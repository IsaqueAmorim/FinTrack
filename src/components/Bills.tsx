import React, { useState, useMemo } from 'react';
import { Calendar, CheckCircle2, AlertCircle, Plus, Search, Clock, ArrowUpRight, Filter, Wallet } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import Modal from './ui/Modal';

const Bills = () => {
    const { transactions, updateTransaction, addRecurringBill, addTransaction, categories } = useFinance();
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState<'pending' | 'paid'>('pending');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newBill, setNewBill] = useState({ name: '', amount: '', dueDay: '', category: '' });

    const pendingBills = useMemo(() => transactions.filter(t => t.type === 'expense' && t.status === 'prevista'), [transactions]);
    const paidBills = useMemo(() => transactions.filter(t => t.type === 'expense' && t.status === 'realizada'), [transactions]);

    const totalPending = pendingBills.reduce((acc, curr) => acc + curr.amount, 0);
    const totalPaid = paidBills.reduce((acc, curr) => acc + curr.amount, 0);

    const handleMarkAsPaid = (tx: any) => {
        updateTransaction({ ...tx, status: 'realizada', date: new Date().toISOString() });
    };

    const displayedBills = activeTab === 'pending' ? pendingBills : paidBills;

    const filteredBills = displayedBills.filter(tx =>
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleCreateBill = (e: React.FormEvent) => {
        e.preventDefault();

        // Criar regra fixada (mock/planejamento interno)
        addRecurringBill({
            name: newBill.name,
            amount: parseFloat(newBill.amount),
            periodicity: 'mensal',
            dueDay: parseInt(newBill.dueDay, 10),
            categoryId: newBill.category || categories[0].id,
            active: true
        });

        // Injetar primeira parcela prevista no mês atual pra visualização imediata
        const today = new Date();
        let targetDate = new Date(today.getFullYear(), today.getMonth(), parseInt(newBill.dueDay, 10));

        // Se já passou o dia, projeta para o próximo mês
        if (targetDate < today) {
            targetDate.setMonth(targetDate.getMonth() + 1);
        }

        const categoryName = categories.find(c => c.id === newBill.category)?.name || categories[0].name;

        addTransaction({
            description: newBill.name,
            amount: parseFloat(newBill.amount),
            type: 'expense',
            category: categoryName,
            date: targetDate.toISOString(),
            status: 'prevista',
            nature: 'obrigatória'
        });

        setIsModalOpen(false);
        setNewBill({ name: '', amount: '', dueDay: '', category: '' });
    };

    // Helper to sort by date (closest first)
    const sortedBills = [...filteredBills].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Vencimentos e Faturas</h2>
                    <p className="text-zinc-400 text-sm mt-1">Gerencie suas contas fixas e obrigações do mês.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="star-button px-6 py-3 flex items-center space-x-2 text-sm shadow-[0_0_20px_rgba(0,123,255,0.3)] hover:shadow-[0_0_25px_rgba(0,123,255,0.5)] transition-all"
                >
                    <Plus size={20} />
                    <span>Nova Conta Fixa</span>
                </button>
            </div>

            {/* Hero Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1c212c] to-[#0b0e14] border border-white/5 p-8 flex items-center justify-between group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#ef4444]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#ef4444]/20 transition-all duration-500" />
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                            <AlertCircle size={14} className="text-[#ef4444]" />
                            Total Pendente
                        </p>
                        <p className="text-3xl font-bold text-white">R$ {totalPending.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        <p className="text-sm text-zinc-500 mt-1">{pendingBills.length} contas aguardando pagamento</p>
                    </div>
                    <div className="relative z-10 w-16 h-16 rounded-full bg-[#ef4444]/10 flex items-center justify-center shrink-0 border border-[#ef4444]/20">
                        <Clock size={28} className="text-[#ef4444]" />
                    </div>
                </div>

                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1c212c] to-[#0b0e14] border border-white/5 p-8 flex items-center justify-between group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#10b981]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#10b981]/20 transition-all duration-500" />
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                            <CheckCircle2 size={14} className="text-[#10b981]" />
                            Total Pago no Mês
                        </p>
                        <p className="text-3xl font-bold text-white">R$ {totalPaid.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        <p className="text-sm text-zinc-500 mt-1">{paidBills.length} contas já quitadas</p>
                    </div>
                    <div className="relative z-10 w-16 h-16 rounded-full bg-[#10b981]/10 flex items-center justify-center shrink-0 border border-[#10b981]/20">
                        <Wallet size={28} className="text-[#10b981]" />
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="star-card overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white/[0.02]">

                    <div className="flex bg-[#11141d] p-1 rounded-xl border border-white/5 w-fit">
                        <button
                            onClick={() => setActiveTab('pending')}
                            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'pending' ? 'bg-zinc-800 text-white shadow-md' : 'text-zinc-500 hover:text-white'}`}
                        >
                            Pendentes ({pendingBills.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('paid')}
                            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'paid' ? 'bg-zinc-800 text-white shadow-md' : 'text-zinc-500 hover:text-white'}`}
                        >
                            Pagas ({paidBills.length})
                        </button>
                    </div>

                    <div className="flex items-center gap-4 flex-1 md:justify-end">
                        <div className="relative w-full max-w-xs">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                            <input
                                type="text"
                                placeholder="Buscar contas..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-[#1a1f2b] border border-[#2d3548] rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#007bff] transition-all"
                            />
                        </div>
                        <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors">
                            <Filter size={16} />
                            <span className="text-sm font-bold hidden sm:inline">Filtrar</span>
                        </button>
                    </div>
                </div>

                {/* List */}
                <div className="p-2 sm:p-6 bg-[#0b0e14]/50">
                    <div className="space-y-4">
                        {sortedBills.length === 0 ? (
                            <div className="py-20 flex flex-col items-center justify-center text-zinc-500 animate-in fade-in zoom-in-95 duration-500">
                                <CheckCircle2 size={64} className="mb-6 opacity-20" />
                                <p className="text-lg font-bold text-white">Tudo limpo por aqui!</p>
                                <p className="text-sm mt-2 max-w-md text-center text-zinc-400">Não encontramos nenhuma conta {activeTab === 'pending' ? 'pendente' : 'paga'} correspondente à sua busca atual.</p>
                            </div>
                        ) : (
                            sortedBills.map(bill => {
                                const billDate = new Date(bill.date);
                                const isLate = activeTab === 'pending' && billDate < new Date(new Date().setHours(0, 0, 0, 0));

                                return (
                                    <div
                                        key={bill.id}
                                        className={`group relative overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl bg-[#1c212c] border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                      ${activeTab === 'pending' ? 'border-l-4 border-l-[#007bff]/30 hover:border-l-[#007bff] border-white/5' : 'border-white/5 opacity-80'}
                      ${isLate ? 'border-l-[#ef4444] hover:border-l-[#ef4444] bg-[#ef4444]/10' : ''}
                    `}
                                    >
                                        {/* Glowing effect on hover */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                            <div className={`absolute left-0 top-0 bottom-0 w-32 blur-2xl ${isLate ? 'bg-[#ef4444]/20' : activeTab === 'pending' ? 'bg-[#007bff]/20' : 'bg-[#10b981]/10'}`} />
                                        </div>

                                        {/* Info */}
                                        <div className="flex items-center gap-5 relative z-10 w-full sm:w-auto">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border
                        ${activeTab === 'paid' ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20' :
                                                    isLate ? 'bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/20' : 'bg-white/5 text-[#00d4ff] border-white/10'}`}
                                            >
                                                {activeTab === 'paid' ? <CheckCircle2 size={24} /> : <Calendar size={24} />}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <h4 className={`text-base font-bold mb-1 truncate ${activeTab === 'paid' ? 'text-white/70 line-through' : 'text-white'}`}>
                                                    {bill.description}
                                                </h4>
                                                <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
                                                    <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${isLate ? 'bg-[#ef4444]/20 text-[#ef4444]' : 'bg-white/5 text-zinc-400'}`}>
                                                        <Clock size={12} />
                                                        {activeTab === 'paid' ? 'Pago em: ' : 'Vence: '}
                                                        {billDate.toLocaleDateString('pt-BR')}
                                                        {isLate && ' (Atrasado)'}
                                                    </span>
                                                    <span className="text-zinc-500 uppercase tracking-widest text-[10px] bg-zinc-800/50 px-2 py-0.5 rounded-full border border-zinc-700/50">{bill.category}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions & Price */}
                                        <div className="mt-4 sm:mt-0 flex items-center justify-between sm:justify-end gap-6 border-t sm:border-0 border-white/5 pt-4 sm:pt-0 relative z-10 w-full sm:w-auto">
                                            <div className="text-left sm:text-right">
                                                <p className={`text-xl font-black tracking-tight ${activeTab === 'paid' ? 'text-zinc-500' : 'text-white'}`}>
                                                    R$ {bill.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                                </p>
                                            </div>

                                            {activeTab === 'pending' && (
                                                <button
                                                    onClick={() => handleMarkAsPaid(bill)}
                                                    className={`flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all
                            ${isLate
                                                            ? 'bg-[#ef4444] text-white hover:bg-[#dc2626] shadow-[0_0_15px_rgba(239,68,68,0.3)]'
                                                            : 'bg-[#ccff00] text-black hover:bg-[#b3e600] shadow-[0_0_15px_rgba(204,255,0,0.3)]'}
                            hover:scale-105 active:scale-95`}
                                                    title="Marcar como paga"
                                                >
                                                    <CheckCircle2 size={18} />
                                                    Pagar
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Nova Conta Fixa ou Recorrente"
            >
                <form onSubmit={handleCreateBill} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Nome da Conta / Fatura</label>
                        <input
                            type="text"
                            required
                            className="w-full star-input p-4"
                            placeholder="Ex: Aluguel, Academia"
                            value={newBill.name}
                            onChange={(e) => setNewBill({ ...newBill, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Valor (R$)</label>
                            <input
                                type="number"
                                required
                                min="0.01"
                                step="0.01"
                                className="w-full star-input p-4"
                                placeholder="0,00"
                                value={newBill.amount}
                                onChange={(e) => setNewBill({ ...newBill, amount: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Dia do Vencimento</label>
                            <input
                                type="number"
                                required
                                min="1"
                                max="31"
                                className="w-full star-input p-4"
                                placeholder="Ex: 15"
                                value={newBill.dueDay}
                                onChange={(e) => setNewBill({ ...newBill, dueDay: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Categoria</label>
                        <select
                            className="w-full star-input p-4"
                            value={newBill.category}
                            onChange={(e) => setNewBill({ ...newBill, category: e.target.value })}
                            required
                        >
                            <option value="" disabled>Selecione uma categoria...</option>
                            {categories.filter(c => c.type === 'expense').map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="pt-2">
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-[#007bff]/10 border border-[#007bff]/20 text-sm text-[#00d4ff]">
                            <AlertCircle size={20} className="shrink-0 mt-0.5" />
                            <p>Ao criar esta conta fixa, uma nova despesa <strong>prevista</strong> será gerada automaticamente todo mês para você nunca esquecer de pagá-la.</p>
                        </div>
                    </div>

                    <button type="submit" className="w-full star-button py-4 text-sm font-bold uppercase tracking-widest mt-4 shadow-[0_0_20px_rgba(0,123,255,0.3)] hover:shadow-[0_0_30px_rgba(0,123,255,0.5)]">
                        Criar Conta Fixa
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default Bills;
