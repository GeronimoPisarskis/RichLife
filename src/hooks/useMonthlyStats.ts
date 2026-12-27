import { useEffect, useState } from "react";
import { supabase } from "../library/supabase";
import { useAuth } from "../context/AuthContext";
import { loadTransactions } from "../utils/storage";
import { useCurrency } from "../context/CurrencyContext";

export function useMonthlyStats() {
  const { user } = useAuth();
  const { formatCurrency } = useCurrency();
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    totalSavings: 0,
    monthlyContributions: { dreams: 0, goals: 0, total: 0 },
    projectedSavings: 0,
    progress: { dreams: 0, goals: 0, overall: 0 },
    loading: true,
  });

  const loadStats = async () => {
    if (!user) {
      const localTx = await loadTransactions();
      const now = new Date();
      const monthTx = localTx.filter((t: any) => {
        const d = new Date(t.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
      const income = monthTx.filter((t: any) => t.type === "income").reduce((s: number, t: any) => s + Number(t.amount || 0), 0);
      const expenses = monthTx.filter((t: any) => t.type === "expense").reduce((s: number, t: any) => s + Number(t.amount || 0), 0);
      const totalSavings = income - expenses;
      setStats({
        totalIncome: income,
        totalExpenses: expenses,
        totalSavings,
        monthlyContributions: { dreams: 0, goals: 0, total: 0 },
        projectedSavings: totalSavings * 12,
        progress: { dreams: 0, goals: 0, overall: 0 },
        loading: false,
      });
      return;
    }
    try {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const { data: transactions } = await supabase
        .from("transactions")
        .select("*")
        .eq("user_id", user.id)
        .gte("date", startOfMonth.toISOString())
        .lte("date", endOfMonth.toISOString());

      const income = transactions?.filter(t => t.type === "income")
        .reduce((sum: number, t: any) => sum + t.amount, 0) ?? 0;
      const expenses = transactions?.filter(t => t.type === "expense")
        .reduce((sum: number, t: any) => sum + t.amount, 0) ?? 0;
      const totalSavings = income - expenses;

      const { data: dreams } = await supabase
        .from("dreams")
        .select("monthly_contribution")
        .eq("user_id", user.id);
      const dreamsMonthlyTotal = dreams?.reduce((sum: number, d: any) => sum + (d.monthly_contribution ?? 0), 0) ?? 0;

      const { data: goals } = await supabase
        .from("goals")
        .select("monthly_contribution")
        .eq("user_id", user.id);
      const goalsMonthlyTotal = goals?.reduce((sum: number, g: any) => sum + (g.monthly_contribution ?? 0), 0) ?? 0;

      const { data: allDreams } = await supabase
        .from("dreams")
        .select("target_amount, current_amount")
        .eq("user_id", user.id);
      const totalDreamsTarget = allDreams?.reduce((sum: number, d: any) => sum + (d.target_amount ?? 0), 0) ?? 0;
      const totalDreamsCurrent = allDreams?.reduce((sum: number, d: any) => sum + (d.current_amount ?? 0), 0) ?? 0;
      const dreamsProgress = totalDreamsTarget ? (totalDreamsCurrent / totalDreamsTarget) * 100 : 0;

      const { data: allGoals } = await supabase
        .from("goals")
        .select("target_amount, current_amount")
        .eq("user_id", user.id);
      const totalGoalsTarget = allGoals?.reduce((sum: number, g: any) => sum + (g.target_amount ?? 0), 0) ?? 0;
      const totalGoalsCurrent = allGoals?.reduce((sum: number, g: any) => sum + (g.current_amount ?? 0), 0) ?? 0;
      const goalsProgress = totalGoalsTarget ? (totalGoalsCurrent / totalGoalsTarget) * 100 : 0;

      const overallProgress = (totalDreamsTarget + totalGoalsTarget) > 0
        ? ((totalDreamsCurrent + totalGoalsCurrent) / (totalDreamsTarget + totalGoalsTarget)) * 100
        : 0;

      setStats({
        totalIncome: income,
        totalExpenses: expenses,
        totalSavings,
        monthlyContributions: {
          dreams: dreamsMonthlyTotal,
          goals: goalsMonthlyTotal,
          total: dreamsMonthlyTotal + goalsMonthlyTotal,
        },
        projectedSavings: totalSavings * 12,
        progress: { dreams: dreamsProgress, goals: goalsProgress, overall: overallProgress },
        loading: false,
      });
    } catch (error) {
      console.error("Erreur chargement statistiques:", error);
      setStats(prev => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => { loadStats(); }, [user]);

  return { ...stats, formatCurrency, refresh: loadStats };
}
