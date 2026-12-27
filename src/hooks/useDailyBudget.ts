import { useEffect, useState } from "react";
import { supabase } from "../library/supabase";
import { useAuth } from "../context/AuthContext";
import { loadTransactions } from "../utils/storage";

export interface Credit {
  id: string;
  title: string;
  totalAmount: number;
  paidAmount: number;
  remainingMonths: number;
  startDate: string;
  monthlyPayment: number;
  description?: string;
}

export function useDailyBudget() {
  const { user } = useAuth();
  const [credits, setCredits] = useState<Credit[]>([]);
  const [loading, setLoading] = useState(true);
  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [monthlyExpenses, setMonthlyExpenses] = useState(0);

  const loadData = async () => {
    if (!user) {
      const localTx = await loadTransactions();
      const now = new Date();
      const monthTx = localTx.filter((t: any) => {
        const d = new Date(t.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
      const income = monthTx.filter((t: any) => t.type === "income").reduce((s: number, t: any) => s + Number(t.amount || 0), 0);
      const expenses = monthTx.filter((t: any) => t.type === "expense").reduce((s: number, t: any) => s + Number(t.amount || 0), 0);
      setMonthlyIncome(income);
      setMonthlyExpenses(expenses);
      setCredits([]);
      setLoading(false);
      return;
    }
    try {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

      const { data: transactions, error: txError } = await supabase
        .from("transactions")
        .select("*")
        .eq("user_id", user.id)
        .gte("date", startOfMonth.toISOString())
        .lte("date", endOfMonth.toISOString());

      if (txError) throw txError;

      const income = transactions?.filter(t => t.type === "income")
        .reduce((sum: number, t: any) => sum + t.amount, 0) ?? 0;

      const expenses = transactions?.filter(t => t.type === "expense")
        .reduce((sum: number, t: any) => sum + t.amount, 0) ?? 0;

      setMonthlyIncome(income);
      setMonthlyExpenses(expenses);

      const { data: creditsData, error: creditsError } = await supabase
        .from("credits")
        .select("*")
        .eq("user_id", user.id);

      if (creditsError) throw creditsError;
      setCredits(creditsData ?? []);
    } catch (error) {
      console.error("Erreur chargement données budget:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, [user]);

  const addCredit = async (credit: Omit<Credit, "id" | "paidAmount">) => {
    if (!user) return;
    const newCredit = {
      ...credit,
      user_id: user.id,
      paid_amount: 0,
      start_date: credit.startDate || new Date().toISOString(),
    };
    const { data, error } = await supabase
      .from("credits")
      .insert(newCredit)
      .select()
      .single();
    if (error) return console.error(error);
    setCredits(prev => [...prev, data as Credit]);
  };

  const deleteCredit = async (creditId: string) => {
    const { error } = await supabase
      .from("credits")
      .delete()
      .eq("id", creditId)
      .eq("user_id", user?.id);
    if (error) console.error(error);
    else setCredits(prev => prev.filter(c => c.id !== creditId));
  };

  const totalMonthlyCreditPayments = credits.reduce((sum, credit) => {
    const remaining = credit.totalAmount - credit.paidAmount;
    if (remaining > 0 && credit.remainingMonths > 0) return sum + credit.monthlyPayment;
    return sum;
  }, 0);

  const totalCommitments = monthlyExpenses + totalMonthlyCreditPayments;
  const getRemainingDays = () => {
    const today = new Date();
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    return lastDay.getDate() - today.getDate();
  };
  const remainingDays = getRemainingDays();
  const dailyBudget = (monthlyIncome - totalCommitments) / (remainingDays || 1);
  const remainingMonthlyBudget = monthlyIncome - totalCommitments;

  return {
    credits,
    totalMonthlyCreditPayments,
    dailyBudget: dailyBudget > 0 ? dailyBudget : 0,
    remainingMonthlyBudget: remainingMonthlyBudget > 0 ? remainingMonthlyBudget : 0,
    remainingDays,
    addCredit,
    deleteCredit,
    loading,
    refresh: loadData,
  };
}
