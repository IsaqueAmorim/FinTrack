import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export const useCalculations = () => {
    const { transactions, accounts, cards, goals } = useFinance();

    return useMemo(() => {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const daysRemaining = daysInMonth - today.getDate() + 1;

        // 1. Saldo Disponível Atual (Soma das contas)
        const saldoDisponivelAtual = accounts.reduce((acc, account) => acc + account.balance, 0);

        // Filtrar transações do mês atual
        const currentMonthTransactions = transactions.filter(t => {
            const tDate = new Date(t.date);
            // For timezone safety, just simple string check or Date check
            return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
        });

        // Receitas e Despesas do Mês (Realizadas) para estatísticas
        const receitasMesRealizadas = currentMonthTransactions
            .filter(t => t.type === 'income' && t.status === 'realizada')
            .reduce((acc, t) => acc + t.amount, 0);

        const despesasMesRealizadas = currentMonthTransactions
            .filter(t => t.type === 'expense' && t.status === 'realizada' && !t.cardId) // excluding credit card purchases from immediate cash flow if they are paid via invoice
            .reduce((acc, t) => acc + t.amount, 0);

        const saldoMes = receitasMesRealizadas - despesasMesRealizadas;

        // 2. Receitas Previstas Restantes
        const receitasPrevistasRestantes = currentMonthTransactions
            .filter(t => t.type === 'income' && t.status === 'prevista')
            .reduce((acc, t) => acc + t.amount, 0);

        // 3. Despesas Obrigatórias Pendentes (que não são de cartão de crédito)
        const despesasObrigatoriasPendentes = currentMonthTransactions
            .filter(t => t.type === 'expense' && t.status === 'prevista' && t.nature === 'obrigatória' && !t.cardId)
            .reduce((acc, t) => acc + t.amount, 0);

        // 4. Reservas/Metas do Mês
        const reservasMetasMes = goals.reduce((acc, goal) => acc + goal.monthlyContribution, 0);

        // 5. Compromissos de Cartão no Mês (Faturas em aberto)
        // Para simplificar no MVP: soma das transações de cartão do mês atual ou faturas
        // Vamos somar todas as despesas feitas nos cartões (realizadas e previstas) para este ciclo
        const compromissosCartaoNoMes = currentMonthTransactions
            .filter(t => t.type === 'expense' && t.cardId)
            .reduce((acc, t) => acc + t.amount, 0);

        // Patrimônio Líquido Simplificado
        const patrimonioLiquido = saldoDisponivelAtual - compromissosCartaoNoMes; // simplified

        // Fórmula "Quanto posso gastar hoje?"
        const saldoPlanejavelRestante =
            saldoDisponivelAtual
            + receitasPrevistasRestantes
            - despesasObrigatoriasPendentes
            - reservasMetasMes
            - compromissosCartaoNoMes;

        const disponivelHoje = Math.max(0, saldoPlanejavelRestante / daysRemaining);

        return {
            saldoDisponivelAtual,
            receitasMesRealizadas,
            despesasMesRealizadas,
            saldoMes,
            patrimonioLiquido,
            saldoPlanejavelRestante,
            disponivelHoje,
            diasRestantes: daysRemaining
        };
    }, [transactions, accounts, cards, goals]);
};
