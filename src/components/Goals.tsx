import React, { useState } from 'react';
import { Target, Plus, TrendingUp, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { useFinance, Goal } from '../context/FinanceContext';
import Modal from './ui/Modal';

const Goals = () => {
    const { goals, addGoal } = useFinance();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newGoal, setNewGoal] = useState({
        name: '',
        targetAmount: '',
        monthlyContribution: '',
        deadline: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addGoal({
            name: newGoal.name,
            targetAmount: parseFloat(newGoal.targetAmount),
            currentAmount: 0,
            monthlyContribution: parseFloat(newGoal.monthlyContribution),
            deadline: newGoal.deadline,
        });
        setIsModalOpen(false);
        setNewGoal({ name: '', targetAmount: '', monthlyContribution: '', deadline: '' });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white tracking-tight">Metas Financeiras</h2>
                    <p className="text-zinc-400 text-sm mt-1">Defina objetivos de economia e acompanhe seu progresso.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="star-button px-6 py-3 flex items-center space-x-2 text-sm shadow-[0_0_20px_rgba(0,123,255,0.3)] hover:shadow-[0_0_25px_rgba(0,123,255,0.5)] transition-all"
                >
                    <Plus size={20} />
                    <span>Nova Meta</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {goals.map((goal) => {
                    const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
                    const isCompleted = progress >= 100;

                    return (
                        <div
                            key={goal.id}
                            className="star-card p-6 flex flex-col justify-between group hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden"
                        >
                            {isCompleted && (
                                <div className="absolute -right-12 top-6 bg-[#10b981] text-white text-[10px] font-bold uppercase py-1 px-12 rotate-45 shadow-lg">
                                    Concluído
                                </div>
                            )}

                            <div className="space-y-4">
                                <div className="flex items-start justify-between">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border
                    ${isCompleted ? 'bg-[#10b981]/10 text-[#10b981] border-[#10b981]/20' : 'bg-[#007bff]/10 text-[#00d4ff] border-[#007bff]/20'}`}
                                    >
                                        {isCompleted ? <CheckCircle2 size={24} /> : <Target size={24} />}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-lg font-bold text-white mb-1">{goal.name}</h3>
                                    <div className="flex items-center gap-4 text-xs font-medium text-zinc-400">
                                        <span className="flex items-center gap-1">
                                            <TrendingUp size={12} className={isCompleted ? 'text-[#10b981]' : 'text-[#007bff]'} />
                                            R$ {goal.monthlyContribution.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} / mês
                                        </span>
                                        {goal.deadline && (
                                            <span className="flex items-center gap-1">
                                                <CalendarIcon size={12} className="text-[#ff4d4d]" />
                                                {new Date(goal.deadline).toLocaleDateString('pt-BR')}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 space-y-3">
                                <div className="flex justify-between items-end text-sm">
                                    <div>
                                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Acumulado</p>
                                        <p className="font-bold text-white">R$ {goal.currentAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">Objetivo</p>
                                        <p className="font-bold text-zinc-400">R$ {goal.targetAmount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                                    </div>
                                </div>

                                <div className="relative w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className={`absolute left-0 top-0 bottom-0 rounded-full transition-all duration-1000 ${isCompleted ? 'bg-[#10b981]' : 'bg-gradient-to-r from-[#007bff] to-[#00d4ff]'}`}
                                        style={{ width: `${progress}%` }}
                                    >
                                        <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                    </div>
                                </div>

                                <p className="text-right text-xs font-bold text-white">{progress}% alcançado</p>
                            </div>
                        </div>
                    );
                })}

                {goals.length === 0 && (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-3xl text-zinc-500 hover:border-zinc-700 hover:text-zinc-400 transition-colors cursor-pointer" onClick={() => setIsModalOpen(true)}>
                        <Target size={48} className="mb-4 opacity-50 text-[#007bff]" />
                        <p className="text-lg font-bold text-white">Nenhuma Meta Cadastrada</p>
                        <p className="text-sm mt-2">Clique aqui para criar sua primeira meta financeira.</p>
                    </div>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Criar Nova Meta Financeira"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Nome da Meta</label>
                        <input
                            type="text"
                            required
                            className="w-full star-input p-4"
                            placeholder="Ex: Reserva de Emergência, Viagem Europa"
                            value={newGoal.name}
                            onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Valor do Objetivo (R$)</label>
                            <input
                                type="number"
                                required
                                min="0.01"
                                step="0.01"
                                className="w-full star-input p-4"
                                placeholder="10000,00"
                                value={newGoal.targetAmount}
                                onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Aporte Mensal (R$)</label>
                            <input
                                type="number"
                                required
                                min="0.01"
                                step="0.01"
                                className="w-full star-input p-4"
                                placeholder="500,00"
                                value={newGoal.monthlyContribution}
                                onChange={(e) => setNewGoal({ ...newGoal, monthlyContribution: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Prazo (Opcional)</label>
                        <input
                            type="date"
                            className="w-full star-input p-4 text-white"
                            value={newGoal.deadline}
                            onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="w-full star-button py-4 text-sm font-bold uppercase tracking-widest mt-4 shadow-[0_0_20px_rgba(0,123,255,0.3)]">
                        Cadastrar Meta
                    </button>
                </form>
            </Modal>
        </div>
    );
};

export default Goals;
