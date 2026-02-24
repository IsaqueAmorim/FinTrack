import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../services/api';

// ==========================================
// Types & Interfaces
// ==========================================
export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'prevista' | 'realizada';
export type TransactionNature = 'obrigatória' | 'variável';

export interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  status: TransactionStatus;
  nature?: TransactionNature;
  accountId?: number;
  cardId?: number;
  installments?: { current: number; total: number };
  installmentsCurrent?: number;
  installmentsTotal?: number;
}

export interface Account {
  id: number;
  name: string;
  type: string;
  balance: number;
  color: string;
  number: string;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
}

export interface Card {
  id: number;
  name: string;
  limit: number;
  closingDay: number;
  dueDay: number;
}

export interface RecurringBill {
  id: number;
  name: string;
  amount: number;
  periodicity: 'mensal' | 'semanal';
  dueDay: number;
  categoryId: string;
  active: boolean;
}

export interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  monthlyContribution: number;
  deadline?: string;
}

export interface NotificationItem {
  id: number;
  type: 'conta' | 'fatura_cartao' | 'parcela' | 'meta';
  referenceId: number;
  message: string;
  dueDate: string;
  read: boolean;
}

// ==========================================
// Context Type
// ==========================================
interface FinanceContextType {
  transactions: Transaction[];
  accounts: Account[];
  categories: Category[];
  cards: Card[];
  recurringBills: RecurringBill[];
  goals: Goal[];
  notifications: NotificationItem[];
  loading: boolean;
  apiError: boolean;

  addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: number) => Promise<void>;

  addAccount: (account: Omit<Account, 'id'>) => Promise<void>;
  addCategory: (category: Omit<Category, 'id'>) => Promise<void>;

  addCard: (card: Omit<Card, 'id'>) => Promise<void>;
  addRecurringBill: (bill: Omit<RecurringBill, 'id'>) => Promise<void>;
  addGoal: (goal: Omit<Goal, 'id'>) => Promise<void>;

  markNotificationAsRead: (id: number) => void;

  refreshAll: () => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

// ==========================================
// Provider Component
// ==========================================
export const FinanceProvider = ({ children }: { children: ReactNode }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [recurringBills, setRecurringBills] = useState<RecurringBill[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(false);

  // ==========================================
  // Fetch all data from the backend API
  // ==========================================
  const fetchAll = async () => {
    setLoading(true);
    try {
      const [txRes, accRes, catRes, cardRes, billRes, goalRes] = await Promise.all([
        api.get('/transactions'),
        api.get('/accounts'),
        api.get('/categories'),
        api.get('/cards'),
        api.get('/bills'),
        api.get('/goals'),
      ]);

      setTransactions(txRes.data.map((t: any) => ({
        ...t,
        date: t.date ? new Date(t.date).toISOString().split('T')[0] : '',
        installments: t.installmentsCurrent != null
          ? { current: t.installmentsCurrent, total: t.installmentsTotal }
          : undefined,
      })));
      setAccounts(accRes.data);
      setCategories(catRes.data);
      setCards(cardRes.data);
      setRecurringBills(billRes.data);
      setGoals(goalRes.data.map((g: any) => ({
        ...g,
        deadline: g.deadline ? new Date(g.deadline).toISOString().split('T')[0] : undefined,
      })));
    } catch (err) {
      console.error('Erro ao carregar dados da API:', err);
      setApiError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // ==========================================
  // Transactions
  // ==========================================
  const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    const payload = {
      ...transaction,
      installmentsCurrent: transaction.installments?.current ?? null,
      installmentsTotal: transaction.installments?.total ?? null,
      installments: undefined,
    };
    const { data } = await api.post('/transactions', payload);
    const normalized = {
      ...data,
      date: data.date ? new Date(data.date).toISOString().split('T')[0] : '',
      installments: data.installmentsCurrent != null
        ? { current: data.installmentsCurrent, total: data.installmentsTotal }
        : undefined,
    };
    setTransactions(prev => [normalized, ...prev]);
  };

  const updateTransaction = (updatedTransaction: Transaction) => {
    // Local optimistic update (can add PUT endpoint later)
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const deleteTransaction = async (id: number) => {
    await api.delete(`/transactions/${id}`);
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  // ==========================================
  // Accounts
  // ==========================================
  const addAccount = async (account: Omit<Account, 'id'>) => {
    const { data } = await api.post('/accounts', account);
    setAccounts(prev => [...prev, data]);
  };

  // ==========================================
  // Categories
  // ==========================================
  const addCategory = async (category: Omit<Category, 'id'>) => {
    const { data } = await api.post('/categories', category);
    setCategories(prev => [...prev, data]);
  };

  // ==========================================
  // Cards
  // ==========================================
  const addCard = async (card: Omit<Card, 'id'>) => {
    const { data } = await api.post('/cards', card);
    setCards(prev => [...prev, data]);
  };

  // ==========================================
  // Recurring Bills
  // ==========================================
  const addRecurringBill = async (bill: Omit<RecurringBill, 'id'>) => {
    const { data } = await api.post('/bills', bill);
    setRecurringBills(prev => [...prev, data]);
  };

  // ==========================================
  // Goals
  // ==========================================
  const addGoal = async (goal: Omit<Goal, 'id'>) => {
    const { data } = await api.post('/goals', goal);
    setGoals(prev => [...prev, data]);
  };

  // ==========================================
  // Notifications (client-side only for now)
  // ==========================================
  const markNotificationAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      accounts,
      categories,
      cards,
      recurringBills,
      goals,
      notifications,
      loading,
      apiError,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addAccount,
      addCategory,
      addCard,
      addRecurringBill,
      addGoal,
      markNotificationAsRead,
      refreshAll: fetchAll,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
