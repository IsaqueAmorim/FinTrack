import React, { useState } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Play,
  Gamepad2,
  HeartPulse,
  Plus,
  Wifi,
  Star,
  Quote,
  Wallet,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useCalculations } from '../hooks/useCalculations';
import { useFinance } from '../context/FinanceContext';

const activityData = [
  { name: 'JAN', value: 200 },
  { name: 'FEV', value: 400 },
  { name: 'MAR', value: 300 },
  { name: 'ABR', value: 800 },
  { name: 'MAI', value: 600 },
  { name: 'JUN', value: 400 },
  { name: 'JUL', value: 700 },
];

const StatCard = ({ title, amount, icon: Icon, color, subtext }: any) => (
  <div className="star-card p-6 flex items-center space-x-4">
    <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
      <div className={`absolute inset-0 rounded-full border-4 border-zinc-800`} />
      <div className={`absolute inset-0 rounded-full border-4 border-t-transparent border-r-transparent rotate-45`} style={{ borderColor: color }} />
      <Icon size={18} style={{ color }} />
    </div>
    <div className="min-w-0">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider truncate" title={title}>{title}</p>
      <p className="text-xl font-bold text-white truncate">R$ {amount}</p>
      {subtext && <p className="text-xs text-zinc-500 truncate">{subtext}</p>}
    </div>
  </div>
);

const Dashboard = () => {
  const calculations = useCalculations();
  const { transactions, cards, updateTransaction, notifications, markNotificationAsRead } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');

  const formatMsg = (val: number) => val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // Main Card Color Logic
  const canSpendTodayColor = calculations.disponivelHoje > 0 ? '#ccff00' : '#ef4444';
  const isCompromised = calculations.saldoPlanejavelRestante < 0;

  // Próximos Vencimentos - Mock logic for pending bills
  const nextBills = transactions
    .filter(t => t.type === 'expense' && t.status === 'prevista')
    .slice(0, 3); // top 3 for dashboard

  const handleMarkAsPaid = (tx: any) => {
    updateTransaction({ ...tx, status: 'realizada', date: new Date().toISOString() });
  };

  const currentCard = cards[0]; // primary card

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Main Content */}
      <div className="flex-1 space-y-8 min-w-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Buscar transação"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent border-none focus:ring-0 text-white placeholder-zinc-500 pl-12"
            />
          </div>
          <div className="flex items-center space-x-6">
            <div className="relative group">
              <button className="relative p-2 text-zinc-400 hover:text-white transition-colors">
                <Bell size={20} />
                {notifications.some(n => !n.read) && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-[#ff4d4d] rounded-full border-2 border-[#0b0e14]" />
                )}
              </button>

              {/* Notifications Dropdown */}
              <div className="absolute right-0 mt-2 w-80 bg-[#1c212c] rounded-2xl shadow-2xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-4 border-b border-white/5">
                  <h3 className="text-sm font-bold text-white">Notificações</h3>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-sm text-zinc-500">Nenhuma notificação.</div>
                  ) : (
                    notifications.map(notif => (
                      <div
                        key={notif.id}
                        className={`p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors cursor-pointer ${notif.read ? 'opacity-50' : ''}`}
                        onClick={() => markNotificationAsRead(notif.id)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${notif.read ? 'bg-zinc-600' : 'bg-[#007bff]'}`} />
                          <div>
                            <p className="text-sm font-bold text-white mb-1">{notif.title}</p>
                            <p className="text-xs text-zinc-400">{notif.message}</p>
                            <p className="text-[10px] text-zinc-500 mt-2">{new Date(notif.date).toLocaleDateString('pt-BR')}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-zinc-800">
                <img src="https://picsum.photos/seed/avatar/100/100" alt="Avatar" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </div>

        {/* Motivational Banner or Alert Banner */}
        {isCompromised ? (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#ef4444] to-[#b91c1c] p-8 text-white">
            <div className="relative z-10 max-w-lg">
              <AlertTriangle className="mb-4 opacity-70" size={32} />
              <h2 className="text-xl font-bold mb-2">Atenção! Seu planejamento do mês está comprometido.</h2>
              <p className="text-white/80 text-sm">O saldo planejável é de R$ {formatMsg(calculations.saldoPlanejavelRestante)}. Reveja suas despesas variáveis.</p>
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#007bff] to-[#00d4ff] p-8 text-white">
            <div className="relative z-10 max-w-lg">
              <Quote className="mb-4 opacity-50" size={32} />
              <h2 className="text-2xl font-bold mb-2">"O planejamento transforma sonhos em objetivos alcançáveis."</h2>
              <p className="text-white/80 text-sm">Você tem R$ {formatMsg(calculations.disponivelHoje)} disponíveis para gastar hoje com segurança.</p>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          </div>
        )}

        {/* Stats Grid MVP */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Posso Gastar Hoje?"
            amount={formatMsg(calculations.disponivelHoje)}
            icon={Wallet}
            color={canSpendTodayColor}
            subtext={isCompromised ? 'Revisar orçamento!' : `Restam ${calculations.diasRestantes} dias`}
          />
          <StatCard title="Saldo do Mês" amount={formatMsg(calculations.saldoMes)} icon={ArrowUpRight} color="#00d4ff" />
          <StatCard title="Patrimônio Líquido" amount={formatMsg(calculations.patrimonioLiquido)} icon={ArrowUpRight} color="#8b5cf6" />
          <StatCard title="Saldo Consolidado" amount={formatMsg(calculations.saldoDisponivelAtual)} icon={Wallet} color="#10b981" />
        </div>

        {/* Activity Chart row */}
        <div className="star-card p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white">Análise do Mês</h3>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1c212c" vertical={false} />
                <XAxis dataKey="name" stroke="#4a5568" tickLine={false} axisLine={false} tick={{ fontSize: 10, fontWeight: 'bold' }} dy={10} />
                <YAxis hide />
                <Tooltip contentStyle={{ backgroundColor: '#00d4ff', color: '#fff', borderRadius: '8px', border: 'none', fontWeight: 'bold' }} />
                <Area type="monotone" dataKey="value" stroke="#00d4ff" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transaction History (Estatísticas do mês - Preview) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Transações Recentes</h3>
          </div>
          <div className="overflow-x-auto rounded-xl border border-[#1c212c] bg-transparent">
            <table className="w-full text-left text-sm text-zinc-400">
              <thead className="bg-[#11141d] text-xs uppercase text-zinc-500 border-b border-[#1c212c]">
                <tr>
                  <th className="px-6 py-4 font-bold">Descrição</th>
                  <th className="px-6 py-4 font-bold">Data</th>
                  <th className="px-6 py-4 font-bold">Categoria</th>
                  <th className="px-6 py-4 font-bold text-right">Valor</th>
                  <th className="px-6 py-4 font-bold text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1c212c]">
                {transactions
                  .filter(tx =>
                    tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    tx.category.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-bold text-white flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
                          {tx.type === 'income' ? <ArrowUpRight size={14} className="text-[#10b981]" /> : <ArrowDownRight size={14} className="text-[#ef4444]" />}
                        </div>
                        <span>{tx.description}</span>
                      </td>
                      <td className="px-6 py-4">{new Date(tx.date).toLocaleDateString('pt-BR')}</td>
                      <td className="px-6 py-4">
                        <span className="inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs">{tx.category}</span>
                      </td>
                      <td className={`px-6 py-4 text-right font-bold ${tx.type === 'income' ? 'text-[#10b981]' : 'text-white'}`}>
                        {tx.type === 'income' ? '+' : '-'}R$ {formatMsg(tx.amount)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${tx.status === 'realizada' ? 'bg-[#10b981]/20 text-[#10b981]' : 'bg-[#ef4444]/20 text-[#ef4444]'
                          }`}>
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                {transactions.filter(tx => tx.description.toLowerCase().includes(searchTerm.toLowerCase()) || tx.category.toLowerCase().includes(searchTerm.toLowerCase())).length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-zinc-500">
                      Nenhuma transação encontrada.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-[380px] shrink-0 space-y-8">
        {/* Credit Card Refletido do Contexto */}
        <div className="relative h-56 rounded-3xl bg-gradient-to-br from-[#0b0e14] via-[#1c212c] to-[#007bff] p-8 overflow-hidden shadow-2xl border border-white/10">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <Star size={32} className="text-white fill-white" />
              <Wifi size={24} className="text-white/60 rotate-90" />
            </div>
            <div className="space-y-4">
              <p className="text-lg font-bold text-white">{currentCard?.name || 'Cartão de Crédito'}</p>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Limite Total</p>
                  <p className="text-sm font-bold text-white">R$ {formatMsg(currentCard?.limit || 0)}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Vencimento</p>
                  <p className="text-sm font-bold text-white">Dia {currentCard?.dueDay}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Transaction */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-white">Ações Rápidas</h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/5 group">
              <div className="w-12 h-12 rounded-full bg-[#10b981]/10 flex items-center justify-center mb-3 group-hover:bg-[#10b981]/20 transition-colors">
                <ArrowUpRight size={24} className="text-[#10b981]" />
              </div>
              <span className="text-xs font-bold text-white uppercase tracking-wider">Receita</span>
            </button>
            <button className="flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/5 group">
              <div className="w-12 h-12 rounded-full bg-[#ef4444]/10 flex items-center justify-center mb-3 group-hover:bg-[#ef4444]/20 transition-colors">
                <ArrowDownRight size={24} className="text-[#ef4444]" />
              </div>
              <span className="text-xs font-bold text-white uppercase tracking-wider">Despesa</span>
            </button>
          </div>
        </div>

        {/* Meta Simplificada */}
        <div className="star-card p-6">
          <h3 className="text-sm font-bold text-zinc-400 mb-4 uppercase tracking-wider">Meta do Mês</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-white">
              <span>Reserva de Emergência</span>
              <span>65%</span>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div className="bg-[#ccff00] h-2 rounded-full" style={{ width: '65%' }}></div>
            </div>
          </div>
        </div>
        <div className="star-card p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Próximos Vencimentos</h3>
          <div className="flex-1 space-y-4 max-h-[300px] overflow-y-auto">
            {nextBills.length === 0 ? (
              <div className="text-center text-zinc-500 py-4">Nenhuma conta pendente próxima.</div>
            ) : (
              nextBills.map(bill => (
                <div key={bill.id} className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/5 relative">
                  <p className="text-sm font-bold text-white truncate pr-8">{bill.description}</p>
                  <p className="text-xs text-[#ff4d4d] font-bold mt-1">Vence: {new Date(bill.date).toLocaleDateString('pt-BR')}</p>
                  <p className="text-sm font-bold text-zinc-300 mt-2">R$ {formatMsg(bill.amount)}</p>
                  <button
                    onClick={() => handleMarkAsPaid(bill)}
                    className="absolute top-4 right-4 text-zinc-500 hover:text-[#ccff00] transition-colors"
                    title="Marcar como pago"
                  >
                    <CheckCircle2 size={20} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

