import React, { useState } from 'react';
import { Plus, CreditCard, MoreVertical, Wifi, Star } from 'lucide-react';
import { useFinance, Card } from '../context/FinanceContext';
import Modal from './ui/Modal';

const COLORS = ['#007bff', '#0b0e14', '#10b981', '#8b5cf6', '#ef4444']; // Opções fixas de temas de cartão

interface AccountsProps {
  onNavigate?: (view: any, id?: number) => void;
}

const Accounts: React.FC<AccountsProps> = ({ onNavigate }) => {
  const { cards, addCard } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [newCard, setNewCard] = useState({
    name: '',
    limit: '',
    closingDay: '',
    dueDay: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCard({
      name: newCard.name,
      limit: parseFloat(newCard.limit),
      closingDay: parseInt(newCard.closingDay, 10),
      dueDay: parseInt(newCard.dueDay, 10),
    });
    setIsModalOpen(false);
    setNewCard({ name: '', limit: '', closingDay: '', dueDay: '' });
  };

  const handleCardClick = (card: Card) => {
    if (onNavigate) {
      onNavigate('card_details', card.id);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Meus Cartões</h2>
          <p className="text-zinc-400 text-sm mt-1">Gerencie seus cartões de crédito e limites.</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="star-button px-6 py-3 flex items-center space-x-2 text-sm shadow-[0_0_20px_rgba(0,123,255,0.3)] hover:shadow-[0_0_25px_rgba(0,123,255,0.5)] transition-all"
        >
          <Plus size={20} />
          <span>Cadastrar Cartão</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {cards.map((card, index) => {
          const cardColor = COLORS[index % COLORS.length];
          const isDarkTheme = cardColor === '#0b0e14';

          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(card)}
              className="relative h-56 rounded-3xl p-8 overflow-hidden shadow-2xl group transition-transform hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/5 cursor-pointer"
              style={{ background: `linear-gradient(135deg, ${cardColor}, ${isDarkTheme ? '#1c212c' : cardColor + 'dd'})` }}
            >
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <Star size={32} className={`fill-current opacity-80 ${isDarkTheme ? 'text-white' : 'text-white/40'}`} />
                  <div className="flex items-center gap-3">
                    <Wifi size={24} className="text-white/60 rotate-90" />
                    <button className="text-white/60 hover:text-white transition-colors" onClick={(e) => e.stopPropagation()}>
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-xl font-bold text-white font-mono tracking-[0.15em]">
                    **** **** **** {Math.floor(Math.random() * 9000) + 1000}
                  </p>

                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Nome do Cartão</p>
                      <p className="text-sm font-bold text-white uppercase truncate max-w-[140px]">{card.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-1">Limite Total</p>
                      <p className="text-base font-bold text-white">R$ {card.limit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-bold text-white/60 uppercase tracking-wider border-t border-white/10 pt-3 mt-2">
                    <p>Fecha dia: <span className="text-white text-xs">{card.closingDay}</span></p>
                    <p>Vence dia: <span className="text-white text-xs">{card.dueDay}</span></p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-30 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-end justify-center pb-6">
                <span className="text-white font-bold text-sm tracking-widest uppercase">Ver Detalhes</span>
              </div>
            </div>
          );
        })}

        {cards.length === 0 && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 rounded-3xl text-zinc-500 hover:border-zinc-700 hover:text-zinc-400 transition-colors cursor-pointer" onClick={() => setIsModalOpen(true)}>
            <CreditCard size={48} className="mb-4 opacity-50" />
            <p className="font-bold">Nenhum cartão cadastrado</p>
            <p className="text-sm">Clique para adicionar seu primeiro cartão</p>
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Cadastrar Novo Cartão"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Nome do Cartão</label>
            <input
              type="text"
              required
              className="w-full star-input p-4"
              placeholder="Ex: Cartão StartPay Platinum"
              value={newCard.name}
              onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Limite Total (R$)</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              className="w-full star-input p-4"
              placeholder="0,00"
              value={newCard.limit}
              onChange={(e) => setNewCard({ ...newCard, limit: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Dia de Fechamento</label>
              <input
                type="number"
                required
                min="1"
                max="31"
                className="w-full star-input p-4"
                placeholder="Ex: 5"
                value={newCard.closingDay}
                onChange={(e) => setNewCard({ ...newCard, closingDay: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Dia de Vencimento</label>
              <input
                type="number"
                required
                min="1"
                max="31"
                className="w-full star-input p-4"
                placeholder="Ex: 10"
                value={newCard.dueDay}
                onChange={(e) => setNewCard({ ...newCard, dueDay: e.target.value })}
              />
            </div>
          </div>

          <button type="submit" className="w-full star-button py-4 text-sm font-bold uppercase tracking-widest mt-4 shadow-[0_0_20px_rgba(0,123,255,0.3)]">
            Cadastrar Cartão
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default Accounts;
