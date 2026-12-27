import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { supabase } from "../library/supabase";
import { loadTransactions as loadLocalTx, saveTransactions as saveLocalTx } from "../utils/storage";
import { useAuth } from "./AuthContext";

const DREAMS_KEY = "@finance_app_dreams";
const GOALS_KEY = "@finance_app_goals";
const CREDITS_KEY = "@finance_app_credits";

interface SyncContextType {
  transactions: any[];
  dreams: any[];
  goals: any[];
  credits: any[];
  isLoading: boolean;
  syncData: () => Promise<void>;
  addTransaction: (data: any) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
}

const SyncContext = createContext<SyncContextType>({} as SyncContextType);

export function SyncProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [dreams, setDreams] = useState<any[]>([]);
  const [goals, setGoals] = useState<any[]>([]);
  const [credits, setCredits] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadLocal = async (key: string) => {
    try {
      const raw = await AsyncStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const syncData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [localTx, localDreams, localGoals, localCredits] = await Promise.all([
        loadLocalTx(),
        loadLocal(DREAMS_KEY),
        loadLocal(GOALS_KEY),
        loadLocal(CREDITS_KEY),
      ]);

      if (!user) {
        setTransactions(localTx);
        setDreams(localDreams);
        setGoals(localGoals);
        setCredits(localCredits);
        return;
      }

      const [txRes, dreamsRes, goalsRes, creditsRes] = await Promise.all([
        supabase.from("transactions").select("*").eq("user_id", user.id).order("date", { ascending: false }),
        supabase.from("dreams").select("*").eq("user_id", user.id),
        supabase.from("goals").select("*").eq("user_id", user.id),
        supabase.from("credits").select("*").eq("user_id", user.id),
      ]);

      const remoteTx = txRes.error ? localTx : (txRes.data ?? localTx);
      setTransactions(remoteTx);
      await saveLocalTx(remoteTx);

      setDreams(dreamsRes.error ? localDreams : (dreamsRes.data ?? localDreams));
      setGoals(goalsRes.error ? localGoals : (goalsRes.data ?? localGoals));
      setCredits(creditsRes.error ? localCredits : (creditsRes.data ?? localCredits));
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  const addTransaction = useCallback(async (data: any) => {
    const newItem = {
      ...data,
      id: data.id || Date.now().toString(),
      date: data.date || new Date().toISOString(),
    };

    setTransactions((prev) => {
      const updated = [newItem, ...prev];
      saveLocalTx(updated);
      return updated;
    });

    if (user) {
      const { error } = await supabase.from("transactions").insert({
        type: newItem.type,
        amount: newItem.amount,
        category: newItem.category,
        description: newItem.description,
        date: newItem.date,
        user_id: user.id,
      });
      if (!error) {
        await syncData();
      }
    }
  }, [user, syncData]);

  const deleteTransaction = useCallback(async (id: string) => {
    setTransactions((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      saveLocalTx(updated);
      return updated;
    });

    if (user) {
      await supabase.from("transactions").delete().eq("id", id).eq("user_id", user.id);
    }
  }, [user]);

  useEffect(() => {
    syncData();
  }, [syncData]);

  return (
    <SyncContext.Provider
      value={{
        transactions,
        dreams,
        goals,
        credits,
        isLoading,
        syncData,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </SyncContext.Provider>
  );
}

export const useSync = () => useContext(SyncContext);
