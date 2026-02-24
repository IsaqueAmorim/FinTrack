import React, { useState, useMemo } from 'react';
import { useFinance, Transaction } from '../context/FinanceContext';
import { Search, Filter, ArrowUpRight, ArrowDownRight, Calendar as CalendarIcon, Download, RefreshCw } from 'lucide-react';

const Activity = () => {
    const { transactions, categories } = useFinance();
    const [searchTerm, setSearchTerm] = useState('');

    const [filterType, setFilterType] = useState<string>('ALL');
    const [filterCategory, setFilterCategory] = useState<string>('ALL');
    const [filterStatus, setFilterStatus] = useState<string>('ALL');
    const [filterMonth, setFilterMonth] = useState<string>('ALL'); // ex: '0' para janeiro, '1' para fevereiro, etc.

    // Extrair meses únicos existem nas transações para popular o select de Período
    const availableMonths = useMemo(() => {
        const months = new Set<string>();
        transactions.forEach(t => {
            if (!t.date) return;
            const d = new Date(t.date);
            if (isNaN(d.getTime())) return;
            // Salva no formato "YYYY-MM"
            months.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
        });
        return Array.from(months).sort((a, b) => b.localeCompare(a)); // decrescente
    }, [transactions]);

    const formatMonthLabel = (yyyyMm: string) => {
        try {
            const [yearStr, monthStr] = yyyyMm.split('-');
            const year = parseInt(yearStr, 10);
            const month = parseInt(monthStr, 10);
            if (isNaN(year) || isNaN(month)) return yyyyMm;

            const date = new Date(year, month - 1, 1);
            return date.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });
        } catch {
            return yyyyMm;
        }
    };

    const filteredTransactions = useMemo(() => {
        return transactions.filter(t => {
            // Search (safe against undefined variables)
            const desc = t.description?.toLowerCase() || '';
            const cat = t.category?.toLowerCase() || '';
            const matchesSearch = desc.includes(searchTerm.toLowerCase()) || cat.includes(searchTerm.toLowerCase());

            if (!matchesSearch) return false;

            // Type
            if (filterType !== 'ALL' && t.type !== filterType) return false;

            // Category
            if (filterCategory !== 'ALL' && t.category !== filterCategory) return false;

            // Status
            if (filterStatus !== 'ALL' && t.status !== filterStatus) return false;

            // Month
            if (filterMonth !== 'ALL') {
                if (!t.date) return false;
                const d = new Date(t.date);
                if (isNaN(d.getTime())) return false;

                const txMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
                if (txMonth !== filterMonth) return false;
            }

            return true;
        }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [transactions, searchTerm, filterType, filterCategory, filterStatus, filterMonth]);

    // Cálculos do totalizador
    const { totalIncomes, totalExpenses, netTotal } = useMemo(() => {
        let inc = 0, exp = 0;
        filteredTransactions.forEach(t => {
            const amount = t.amount || 0;
            if (t.type === 'income') inc += amount;
            else exp += amount;
        });
        return { totalIncomes: inc, totalExpenses: exp, netTotal: inc - exp };
    }, [filteredTransactions]);

    const resetFilters = () => {
        setFilterType('ALL');
        setFilterCategory('ALL');
        setFilterStatus('ALL');
        setFilterMonth('ALL');
        setSearchTerm('');
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500 pb-20">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Todas as Transações</h2>
                    <p className="text-zinc-400 text-sm mt-1">Filtre, pesquise e analise seu histórico financeiro completo.</p>
                </div>
                <button
                    className="star-button px-6 py-3 flex items-center space-x-2 text-sm shadow-[0_0_20px_rgba(0,123,255,0.3)] hover:shadow-[0_0_25px_rgba(0,123,255,0.5)] transition-all bg-zinc-800 hover:bg-zinc-700 text-white"
                    onClick={() => window.print()}
                >
                    <Download size={20} />
                    <span>Exportar Relatório</span>
                </button>
            </div>

            {/* Toolbar Principal - Apenas as ações globais */}
            <div className="flex items-center justify-between bg-[#11141d] p-4 rounded-xl border border-white/5 shadow-md">
                <div className="flex items-center gap-2 text-zinc-400">
                    <Filter size={18} className="text-[#00d4ff]" />
                    <span className="text-sm font-bold">Tabela Navegável</span>
                </div>
                <button
                    onClick={resetFilters}
                    className="flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-white transition-colors uppercase tracking-wider bg-white/5 py-1.5 px-3 rounded-lg"
                >
                    <RefreshCw size={12} /> Limpar Filtros
                </button>
            </div>

            {/* Lista / Tabela */}
            <div className="star-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-400">
                        <thead className="bg-[#11141d] text-xs uppercase text-zinc-500 border-b border-[#1c212c]">
                            <tr>
                                <th className="px-6 py-4 font-bold align-top">
                                    <div className="flex flex-col gap-2">
                                        <span>Descrição</span>
                                        <div className="relative w-full max-w-[200px]">
                                            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-500" size={14} />
                                            <input
                                                type="text"
                                                placeholder="Buscar..."
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full bg-zinc-900 border border-white/10 rounded-lg py-1.5 pl-8 pr-3 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#007bff] transition-colors"
                                            />
                                        </div>
                                    </div>
                                </th>
                                <th className="px-6 py-4 font-bold align-top">
                                    <div className="flex flex-col gap-2">
                                        <span>Data</span>
                                        <select
                                            value={filterMonth}
                                            onChange={e => setFilterMonth(e.target.value)}
                                            className="w-full max-w-[140px] bg-zinc-900 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-zinc-300 focus:outline-none focus:border-[#007bff] transition-colors"
                                        >
                                            <option value="ALL">Todos os Meses</option>
                                            {availableMonths.map(m => (
                                                <option key={m} value={m} className="capitalize">{formatMonthLabel(m)}</option>
                                            ))}
                                        </select>
                                    </div>
                                </th>
                                <th className="px-6 py-4 font-bold align-top">
                                    <div className="flex flex-col gap-2">
                                        <span>Categoria</span>
                                        <select
                                            value={filterCategory}
                                            onChange={e => setFilterCategory(e.target.value)}
                                            className="w-full max-w-[140px] bg-zinc-900 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-zinc-300 focus:outline-none focus:border-[#007bff] transition-colors"
                                        >
                                            <option value="ALL">Todas</option>
                                            {categories.map(c => (
                                                <option key={c.id} value={c.name}>{c.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </th>
                                <th className="px-6 py-4 font-bold text-center align-top">
                                    <div className="flex flex-col items-center gap-2">
                                        <span>Status</span>
                                        <select
                                            value={filterStatus}
                                            onChange={e => setFilterStatus(e.target.value)}
                                            className="w-full max-w-[120px] bg-zinc-900 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-zinc-300 focus:outline-none focus:border-[#007bff] transition-colors text-center"
                                        >
                                            <option value="ALL">Ambos</option>
                                            <option value="realizada">Pagas</option>
                                            <option value="prevista">Pendentes</option>
                                        </select>
                                    </div>
                                </th>
                                <th className="px-6 py-4 font-bold text-right align-top">
                                    <div className="flex flex-col items-end gap-2">
                                        <span>Valor Diário</span>
                                        <select
                                            value={filterType}
                                            onChange={e => setFilterType(e.target.value)}
                                            className="w-full max-w-[120px] bg-zinc-900 border border-white/10 rounded-lg py-1.5 px-3 text-xs text-zinc-300 focus:outline-none focus:border-[#007bff] transition-colors text-right"
                                        >
                                            <option value="ALL">Geral</option>
                                            <option value="income">Receitas</option>
                                            <option value="expense">Despesas</option>
                                        </select>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1c212c]">
                            {filteredTransactions.map((tx) => (
                                <tr key={tx.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4 font-bold text-white flex items-center space-x-4">
                                        <div className="w-10 h-10 rounded-xl bg-zinc-800/50 flex items-center justify-center shrink-0 border border-white/5">
                                            {tx.type === 'income' ? <ArrowUpRight size={18} className="text-[#10b981]" /> : <ArrowDownRight size={18} className="text-[#ef4444]" />}
                                        </div>
                                        <div>
                                            <span className="block text-sm group-hover:text-[#007bff] transition-colors">{tx.description}</span>
                                            {tx.installments && (
                                                <span className="text-[10px] text-zinc-500 tracking-wider">Parcela {tx.installments.current}/{tx.installments.total}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{tx.date && !isNaN(new Date(tx.date).getTime()) ? new Date(tx.date).toLocaleDateString('pt-BR') : '-'}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-flex items-center rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium border border-white/5 shadow-sm text-zinc-300">
                                            {tx.category || 'Sem Categoria'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase ${tx.status === 'realizada' ? 'bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/20' : 'bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/20'
                                            }`}>
                                            {tx.status}
                                        </span>
                                    </td>
                                    <td className={`px-6 py-4 text-right font-black text-base ${tx.type === 'income' ? 'text-[#10b981]' : 'text-white'}`}>
                                        {tx.type === 'income' ? '+' : '-'}R$ {(tx.amount || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                    </td>
                                </tr>
                            ))}
                            {filteredTransactions.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-16 text-center text-zinc-500">
                                        Nenhuma transação encontrada com os filtros atuais.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Totalizador Fixo */}
            <div className="fixed bottom-0 sm:bottom-6 left-0 sm:left-64 right-0 sm:right-6 mx-auto sm:max-w-[calc(1600px-48px)] p-4 sm:p-6 bg-[#0b0e14]/90 backdrop-blur-xl border-t sm:border border-white/10 sm:rounded-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.5)] z-20">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">Totalizadores da Pesquisa</p>
                        <p className="text-sm font-medium text-zinc-400">Resumo financeiro embasado nos {filteredTransactions.length} registros acima.</p>
                    </div>

                    <div className="flex items-center gap-6 w-full sm:w-auto">
                        <div className="flex-1 sm:flex-none text-center sm:text-right border-r border-white/10 pr-6">
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1 flex items-center justify-center sm:justify-end gap-1">Entradas <ArrowUpRight size={10} className="text-[#10b981]" /></p>
                            <p className="text-lg font-bold text-[#10b981]">R$ {totalIncomes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <div className="flex-1 sm:flex-none text-center sm:text-right border-r border-white/10 pr-6">
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1 flex items-center justify-center sm:justify-end gap-1">Saídas <ArrowDownRight size={10} className="text-[#ef4444]" /></p>
                            <p className="text-lg font-bold text-[#ef4444]">R$ {totalExpenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                        </div>
                        <div className="flex-1 sm:flex-none text-center sm:text-right">
                            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Balanço</p>
                            <p className={`text-xl font-black ${netTotal >= 0 ? 'text-[#ccff00]' : 'text-[#ef4444]'}`}>
                                R$ {netTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Activity;
