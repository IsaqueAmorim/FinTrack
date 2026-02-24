import React, { useMemo, useState } from 'react';
import { Plus, ArrowDownRight, Search, Filter, MoreHorizontal } from 'lucide-react';
import { useFinance, Transaction, TransactionStatus, TransactionNature } from '../context/FinanceContext';
import Modal from './ui/Modal';
import AdvancedFilterModal from './ui/AdvancedFilterModal';
import {
  applyAdvancedFilters,
  buildEmptyRule,
  DateRangeFilter,
  FilterField,
  FilterRule,
} from '../utils/advancedFilters';

const Expenses = () => {
  const { transactions, categories, addTransaction, addCategory } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [rules, setRules] = useState<FilterRule[]>([]);
  const [dateRange, setDateRange] = useState<DateRangeFilter>({ startDate: '', endDate: '' });
  const [draftRules, setDraftRules] = useState<FilterRule[]>([]);
  const [draftDateRange, setDraftDateRange] = useState<DateRangeFilter>({ startDate: '', endDate: '' });

  const expenseCategories = categories.filter(c => c.type === 'expense');
  const expenseTransactions = transactions.filter(t => t.type === 'expense');

  const expenseFilterFields = useMemo<FilterField[]>(() => [
    { key: 'description', label: 'Descrição', type: 'text' },
    {
      key: 'category',
      label: 'Categoria',
      type: 'select',
      options: expenseCategories.map(category => ({ value: category.name, label: category.name })),
    },
    {
      key: 'nature',
      label: 'Natureza',
      type: 'select',
      options: [
        { value: 'variável', label: 'Variável' },
        { value: 'obrigatória', label: 'Obrigatória' },
      ],
    },
    {
      key: 'status',
      label: 'Status',
      type: 'select',
      options: [
        { value: 'realizada', label: 'Realizada' },
        { value: 'prevista', label: 'Prevista' },
      ],
    },
    { key: 'date', label: 'Data', type: 'date' },
    { key: 'amount', label: 'Valor', type: 'number' },
  ], [expenseCategories]);

  const activeFiltersCount = rules.length + (dateRange.startDate ? 1 : 0) + (dateRange.endDate ? 1 : 0);

  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: expenseCategories[0]?.name || '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense' as const,
    status: 'realizada' as TransactionStatus,
    nature: 'variável' as TransactionNature
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTransaction({
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
    });
    setIsModalOpen(false);
    setNewTransaction({
      description: '',
      amount: '',
      category: expenseCategories[0]?.name || '',
      date: new Date().toISOString().split('T')[0],
      type: 'expense',
      status: 'realizada',
      nature: 'variável'
    });
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      addCategory({
        id: Date.now().toString(),
        name: newCategoryName.trim(),
        type: 'expense'
      });
      setNewCategoryName('');
      setIsCategoryModalOpen(false);
    }
  };

  const openFilterModal = () => {
    setDraftRules(rules.length ? rules : [buildEmptyRule(expenseFilterFields)]);
    setDraftDateRange(dateRange);
    setIsFilterModalOpen(true);
  };

  const applyFilters = () => {
    setRules(draftRules);
    setDateRange(draftDateRange);
    setIsFilterModalOpen(false);
  };

  const clearAllFilters = () => {
    setRules([]);
    setDateRange({ startDate: '', endDate: '' });
    setDraftRules([]);
    setDraftDateRange({ startDate: '', endDate: '' });
  };

  const searchedTransactions = expenseTransactions.filter(tx =>
    tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTransactions: Transaction[] = applyAdvancedFilters<Transaction>(
    searchedTransactions,
    rules,
    expenseFilterFields,
    dateRange,
    'date'
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-bold text-white tracking-tight">Despesas</h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setIsCategoryModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-zinc-800 text-white text-sm font-bold hover:bg-zinc-700 transition-all"
          >
            Categorias
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="star-button px-6 py-3 flex items-center space-x-2 text-sm"
          >
            <Plus size={20} />
            <span>Adicionar Despesa</span>
          </button>
        </div>
      </div>

      <div className="star-card overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Buscar despesas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1a1f2b] border border-[#2d3548] rounded-xl py-2 pl-12 pr-4 text-white placeholder-zinc-500 focus:outline-none focus:border-[#007bff]"
            />
          </div>
          <button onClick={openFilterModal} className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors">
            <Filter size={18} />
            <span className="text-sm font-bold">Filtrar {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ''}</span>
          </button>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-xs font-bold px-3 py-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              Limpar
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900/50">
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Descrição</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Categoria</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider text-center">Natureza</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider text-right">Valor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-[#ff4d4d]/10 flex items-center justify-center text-[#ff4d4d]">
                        <ArrowDownRight size={16} />
                      </div>
                      <span className="text-sm font-bold text-white">{tx.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wider">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wider">
                      {tx.nature || 'variável'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">{new Date(tx.date).toLocaleDateString('pt-BR')}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tx.status === 'realizada' ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-[#f59e0b]/20 text-[#f59e0b]'
                      }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-white text-right">-R$ {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-zinc-600 hover:text-white transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-zinc-500">
                    Nenhuma despesa encontrada.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Adicionar Nova Despesa">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Descrição</label>
            <input
              type="text"
              required
              className="w-full star-input p-4"
              placeholder="ex: Assinatura Netflix"
              value={newTransaction.description}
              onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Valor</label>
              <input
                type="number"
                required
                className="w-full star-input p-4"
                placeholder="0,00"
                value={newTransaction.amount}
                onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Data</label>
              <input
                type="date"
                required
                className="w-full star-input p-4"
                value={newTransaction.date}
                onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Categoria</label>
            <select
              className="w-full star-input p-4"
              value={newTransaction.category}
              onChange={(e) => setNewTransaction({ ...newTransaction, category: e.target.value })}
            >
              {expenseCategories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Natureza</label>
              <select
                className="w-full star-input p-4"
                value={newTransaction.nature}
                onChange={(e) => setNewTransaction({ ...newTransaction, nature: e.target.value as TransactionNature })}
              >
                <option value="variável">Variável</option>
                <option value="obrigatória">Obrigatória</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Status</label>
              <select
                className="w-full star-input p-4"
                value={newTransaction.status}
                onChange={(e) => setNewTransaction({ ...newTransaction, status: e.target.value as TransactionStatus })}
              >
                <option value="realizada">Realizada</option>
                <option value="prevista">Prevista</option>
              </select>
            </div>
          </div>

          <button type="submit" className="w-full star-button py-4 text-sm uppercase tracking-widest mt-4">
            Adicionar Despesa
          </button>
        </form>
      </Modal>

      {/* Add Category Modal */}
      <Modal isOpen={isCategoryModalOpen} onClose={() => setIsCategoryModalOpen(false)} title="Nova Categoria">
        <form onSubmit={handleAddCategory} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Nome da Categoria</label>
            <input
              type="text"
              required
              className="w-full star-input p-4"
              placeholder="ex: Lazer"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
            />
          </div>
          <button type="submit" className="w-full star-button py-4 text-sm uppercase tracking-widest mt-4">
            Criar Categoria
          </button>
        </form>
      </Modal>

      <AdvancedFilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filtros de Despesas"
        fields={expenseFilterFields}
        rules={draftRules}
        dateRange={draftDateRange}
        onRulesChange={setDraftRules}
        onDateRangeChange={setDraftDateRange}
        onApply={applyFilters}
        onClear={clearAllFilters}
      />
    </div>
  );
};

export default Expenses;
