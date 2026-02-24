import React, { useMemo, useState } from 'react';
import { Plus, ArrowUpRight, Search, Filter, MoreHorizontal } from 'lucide-react';
import { Transaction, useFinance } from '../context/FinanceContext';
import Modal from './ui/Modal';
import AdvancedFilterModal from './ui/AdvancedFilterModal';
import {
  applyAdvancedFilters,
  buildEmptyRule,
  DateRangeFilter,
  FilterField,
  FilterRule,
} from '../utils/advancedFilters';

const Income = () => {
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
  
  const incomeCategories = categories.filter(c => c.type === 'income');
  const incomeTransactions = transactions.filter(t => t.type === 'income');

  const incomeFilterFields = useMemo<FilterField[]>(() => [
    { key: 'description', label: 'Descrição', type: 'text' },
    {
      key: 'category',
      label: 'Categoria',
      type: 'select',
      options: incomeCategories.map(category => ({ value: category.name, label: category.name })),
    },
    { key: 'date', label: 'Data', type: 'date' },
    { key: 'amount', label: 'Valor', type: 'number' },
  ], [incomeCategories]);

  const activeFiltersCount = rules.length + (dateRange.startDate ? 1 : 0) + (dateRange.endDate ? 1 : 0);

  const [newTransaction, setNewTransaction] = useState({
    description: '',
    amount: '',
    category: incomeCategories[0]?.name || '',
    date: new Date().toISOString().split('T')[0],
    type: 'income' as const
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addTransaction({
      ...newTransaction,
      amount: parseFloat(newTransaction.amount),
      status: 'Recebido'
    });
    setIsModalOpen(false);
    setNewTransaction({
      description: '',
      amount: '',
      category: incomeCategories[0]?.name || '',
      date: new Date().toISOString().split('T')[0],
      type: 'income'
    });
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCategoryName.trim()) {
      addCategory({
        id: Date.now().toString(),
        name: newCategoryName.trim(),
        type: 'income'
      });
      setNewCategoryName('');
      setIsCategoryModalOpen(false);
    }
  };

  const openFilterModal = () => {
    setDraftRules(rules.length ? rules : [buildEmptyRule(incomeFilterFields)]);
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

  const searchedTransactions = incomeTransactions.filter(tx =>
    tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTransactions: Transaction[] = applyAdvancedFilters<Transaction>(
    searchedTransactions,
    rules,
    incomeFilterFields,
    dateRange,
    'date'
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-3xl font-bold text-white tracking-tight">Receitas</h2>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsCategoryModalOpen(true)}
            className="px-6 py-3 rounded-xl bg-zinc-800 text-white text-sm font-bold hover:bg-zinc-700 transition-all"
          >
            Gerenciar Categorias
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="star-button px-6 py-3 flex items-center space-x-2 text-sm"
          >
            <Plus size={20} />
            <span>Adicionar Receita</span>
          </button>
        </div>
      </div>

      <div className="star-card overflow-hidden">
        <div className="p-6 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input 
              type="text" 
              placeholder="Buscar receita..." 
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
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Data</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider text-right">Valor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-zinc-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-[#007bff]/10 flex items-center justify-center text-[#007bff]">
                        <ArrowUpRight size={16} />
                      </div>
                      <span className="text-sm font-bold text-white">{tx.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full bg-zinc-800 text-zinc-400 text-[10px] font-bold uppercase tracking-wider">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-500">{tx.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-[#00d4ff] text-right">+R$ {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-zinc-600 hover:text-white transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-zinc-500">
                    Nenhuma receita encontrada com os filtros atuais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Income Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Adicionar Nova Receita">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Descrição</label>
            <input
              type="text"
              required
              className="w-full star-input p-4"
              placeholder="ex: Salário Mensal"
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
              {incomeCategories.map(cat => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </div>
          <button type="submit" className="w-full star-button py-4 text-sm uppercase tracking-widest mt-4">
            Adicionar Receita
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
              placeholder="ex: Freelance"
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
        title="Filtros de Receitas"
        fields={incomeFilterFields}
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

export default Income;
