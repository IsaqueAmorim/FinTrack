import React, { useState, useMemo } from 'react';
import { ArrowLeft, Search, Filter, ArrowUpRight, ArrowDownRight, CreditCard, ChevronDown } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface CardDetailsProps {
    cardId: number;
    onBack: () => void;
}

const CardDetails: React.FC<CardDetailsProps> = ({ cardId, onBack }) => {
    const { cards, transactions } = useFinance();
    const [searchTerm, setSearchTerm] = useState('');

    const card = cards.find(c => c.id === cardId);

    // No mundo real teríamos cardId na interface Transaction. Aqui fazemos um mock para filtrar despesas 'realizadas'.
    const cardTransactions = useMemo(() => {
        return transactions.filter(t => t.type === 'expense' && t.status === 'realizada');
    }, [transactions]);

    const filteredTransactions = cardTransactions.filter(tx =>
        tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!card) {
        return (
            <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
                <p className="text-zinc-500 mb-4">Cartão não encontrado.</p>
                <button onClick={onBack} className="text-[#007bff] font-bold hover:underline">Voltar</button>
            </div>
        );
    }

    const currentInvoice = cardTransactions.reduce((acc, curr) => acc + curr.amount, 0);
    const availableLimit = Math.max(0, card.limit - currentInvoice);
    const usagePercentage = Math.min(100, (currentInvoice / card.limit) * 100);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header com Voltar */}
            <div className="flex items-center space-x-4">
                <button
                    onClick={onBack}
                    className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors text-zinc-400 hover:text-white"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">{card.name}</h2>
                    <p className="text-zinc-400 text-sm mt-1">Detalhes e histórico de fatura.</p>
                </div>
            </div>

            {/* Grid de Estatísticas do Cartão */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="star-card p-6 flex flex-col justify-between relative overflow-hidden group">
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Fatura Atual</p>
                        <p className="text-3xl font-bold text-[#ef4444]">R$ {currentInvoice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#ef4444]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                </div>

                <div className="star-card p-6 flex flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Limite Disponível</p>
                        <p className="text-3xl font-bold text-[#10b981]">R$ {availableLimit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        <div className="mt-4 w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full ${usagePercentage > 80 ? 'bg-[#ef4444]' : 'bg-[#007bff]'}`}
                                style={{ width: `${usagePercentage}%` }}
                            />
                        </div>
                        <p className="text-[10px] text-right text-zinc-500 mt-2">{usagePercentage.toFixed(1)}% utilizado</p>
                    </div>
                </div>

                <div className="star-card p-6 flex flex-col justify-between">
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">Informações</p>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="text-sm text-zinc-400">Limite Total</span>
                                <span className="text-sm font-bold text-white">R$ {card.limit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-white/5 pb-2">
                                <span className="text-sm text-zinc-400">Fechamento</span>
                                <span className="text-sm font-bold text-white">Dia {card.closingDay}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-zinc-400">Vencimento</span>
                                <span className="text-sm font-bold text-white">Dia {card.dueDay}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Histórico de Transações do Cartão */}
            <div className="star-card overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <h3 className="text-lg font-bold text-white">Histórico de Lançamentos</h3>

                    <div className="flex items-center gap-4 w-full sm:w-auto">
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
                            <input
                                type="text"
                                placeholder="Buscar lançamento..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-[#11141d] border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-[#007bff] transition-colors"
                            />
                        </div>
                        <button className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-zinc-300 hover:text-white hover:bg-white/10 transition-colors shrink-0">
                            <Filter size={16} />
                            <span className="text-sm font-bold hidden sm:inline">Mês Atual</span>
                            <ChevronDown size={14} className="ml-1 opacity-50" />
                        </button>
                    </div>
                </div>

                {/* Timeline das Transações */}
                <div className="p-0">
                    {filteredTransactions.length === 0 ? (
                        <div className="py-16 text-center text-zinc-500">
                            <CreditCard size={48} className="mx-auto mb-4 opacity-20" />
                            <p>Nenhuma transação encontrada nesta fatura.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-white/5">
                            {filteredTransactions.map(tx => (
                                <div key={tx.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-2xl bg-zinc-800/50 flex items-center justify-center shrink-0 border border-white/5 group-hover:bg-[#ef4444]/10 transition-colors">
                                            <ArrowDownRight size={20} className="text-[#ef4444]" />
                                        </div>
                                        <div>
                                            <p className="text-base font-bold text-white mb-1 group-hover:text-[#007bff] transition-colors">{tx.description}</p>
                                            <div className="flex items-center gap-3 text-xs font-medium text-zinc-500">
                                                <span>{new Date(tx.date).toLocaleDateString('pt-BR')}</span>
                                                <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                                                <span className="uppercase tracking-wider">{tx.category}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-lg font-bold text-white">R$ {tx.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                        {tx.installments && (
                                            <p className="text-[10px] text-zinc-500 uppercase tracking-wider mt-1 font-bold">
                                                Parcela {tx.installments.current}/{tx.installments.total}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CardDetails;
