import React, { createContext, useContext, useState } from 'react';
import { oklchToHex } from '../theme/oklch';
import { daysLeftInMonth } from '../theme/format';

export type Bank = {
  id: string;
  name: string;
  last4: string;
  kind: 'Bank' | 'Cash';
  balance: number;
  color: string;
};

export type Asset = {
  id: string;
  name: string;
  kind: 'stocks' | 'gold' | 'cash' | 'crypto' | 'fixed';
  units: number;
  avg: number;
  last: number;
  color: string;
};

export type Category = {
  id: string;
  label: string;
  icon: string;
  hue: number;
};

export type Txn = {
  id: string;
  date: string;
  desc: string;
  cat: string | null;
  bank: string;
  amount: number;
  kind?: 'income';
};

export type Reserve = {
  id: string;
  name: string;
  target: number;
  saved: number;
  due: string | null;
  icon: string;
};

const SEED_BANKS: Bank[] = [
  { id: 'hdfc', name: 'HDFC Savings', last4: '4421', kind: 'Bank', balance: 184320, color: oklchToHex(0.55, 0.13, 250) },
  { id: 'icici', name: 'ICICI Salary', last4: '8812', kind: 'Bank', balance: 92450, color: oklchToHex(0.55, 0.13, 30) },
  { id: 'sbi', name: 'SBI Joint', last4: '2210', kind: 'Bank', balance: 41280, color: oklchToHex(0.55, 0.13, 145) },
  { id: 'wallet', name: 'Cash Wallet', last4: '—', kind: 'Cash', balance: 6800, color: oklchToHex(0.55, 0.1, 80) },
];

const SEED_ASSETS: Asset[] = [
  { id: 'a1', name: 'Nifty 50 Index', kind: 'stocks', units: 124, avg: 218, last: 263.4, color: oklchToHex(0.6, 0.13, 250) },
  { id: 'a2', name: 'Apple Inc.', kind: 'stocks', units: 18, avg: 14820, last: 16210, color: oklchToHex(0.55, 0.04, 80) },
  { id: 'a3', name: 'Sovereign Gold', kind: 'gold', units: 32, avg: 5840, last: 7120, color: oklchToHex(0.7, 0.13, 80) },
  { id: 'a4', name: 'Liquid Cash', kind: 'cash', units: 1, avg: 220000, last: 220000, color: oklchToHex(0.6, 0.08, 145) },
  { id: 'a5', name: 'Bitcoin', kind: 'crypto', units: 0.18, avg: 4200000, last: 5810000, color: oklchToHex(0.65, 0.14, 50) },
  { id: 'a6', name: 'PPF', kind: 'fixed', units: 1, avg: 312000, last: 318400, color: oklchToHex(0.55, 0.1, 200) },
];

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food & Dining', icon: 'Food', hue: 30 },
  { id: 'transit', label: 'Transport', icon: 'Transport', hue: 250 },
  { id: 'rent', label: 'Rent & Bills', icon: 'Home2', hue: 145 },
  { id: 'shop', label: 'Shopping', icon: 'Shop', hue: 320 },
  { id: 'health', label: 'Health', icon: 'Health', hue: 10 },
  { id: 'subs', label: 'Subscriptions', icon: 'Subs', hue: 200 },
];

const SEED_BUDGETS: Record<string, number> = {
  food: 18000, transit: 6000, rent: 32000, shop: 12000, health: 4000, subs: 3500,
};

const SEED_TXNS: Txn[] = [
  { id: 't1', date: '2026-05-04', desc: 'Blue Tokai', cat: 'food', bank: 'hdfc', amount: -480 },
  { id: 't2', date: '2026-05-04', desc: 'Uber to office', cat: 'transit', bank: 'icici', amount: -210 },
  { id: 't3', date: '2026-05-03', desc: 'Salary', cat: null, bank: 'icici', amount: 165000, kind: 'income' },
  { id: 't4', date: '2026-05-03', desc: 'BookMyShow · Sinners', cat: 'shop', bank: 'hdfc', amount: -640 },
  { id: 't5', date: '2026-05-02', desc: 'Spotify Family', cat: 'subs', bank: 'hdfc', amount: -179 },
  { id: 't6', date: '2026-05-02', desc: 'Big Bazaar', cat: 'food', bank: 'sbi', amount: -3240 },
  { id: 't7', date: '2026-05-01', desc: 'Rent · May', cat: 'rent', bank: 'hdfc', amount: -28000 },
  { id: 't8', date: '2026-04-30', desc: 'Apollo Pharmacy', cat: 'health', bank: 'icici', amount: -842 },
  { id: 't9', date: '2026-04-30', desc: 'Petrol · Indian Oil', cat: 'transit', bank: 'icici', amount: -2100 },
  { id: 't10', date: '2026-04-29', desc: 'Zomato · Dinner', cat: 'food', bank: 'wallet', amount: -680 },
  { id: 't11', date: '2026-04-28', desc: 'Amazon · Cable', cat: 'shop', bank: 'hdfc', amount: -1299 },
  { id: 't12', date: '2026-04-28', desc: 'Electricity bill', cat: 'rent', bank: 'icici', amount: -2840 },
  { id: 't13', date: '2026-04-27', desc: 'Auto · Indiranagar', cat: 'transit', bank: 'wallet', amount: -180 },
  { id: 't14', date: '2026-04-26', desc: 'Freelance · Acme', cat: null, bank: 'hdfc', amount: 22000, kind: 'income' },
  { id: 't15', date: '2026-04-25', desc: 'Netflix', cat: 'subs', bank: 'hdfc', amount: -649 },
];

const SEED_RESERVES: Reserve[] = [
  { id: 'r1', name: 'Laptop · M4 Pro', target: 240000, saved: 96000, due: '2026-09-30', icon: 'Bolt' },
  { id: 'r2', name: 'Trip · Hokkaido', target: 180000, saved: 41000, due: '2026-12-15', icon: 'Calendar' },
  { id: 'r3', name: 'Emergency Fund', target: 600000, saved: 320000, due: null, icon: 'Vault' },
  { id: 'r4', name: 'Wedding gift', target: 25000, saved: 18000, due: '2026-06-20', icon: 'Tag' },
];

type Store = {
  banks: Bank[];
  assets: Asset[];
  budgets: Record<string, number>;
  txns: Txn[];
  reserves: Reserve[];
  addTxn: (t: Omit<Txn, 'id'>) => void;
  totalCash: number;
  totalReserved: number;
  totalAssets: number;
  netWorth: number;
  monthSpend: number;
  monthIncome: number;
  spentByCat: Record<string, number>;
  daysLeft: number;
  spendable: number;
  safeDaily: number;
  safeMonthly: number;
  now: Date;
};

const StoreCtx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [banks] = useState(SEED_BANKS);
  const [assets] = useState(SEED_ASSETS);
  const [budgets] = useState(SEED_BUDGETS);
  const [txns, setTxns] = useState(SEED_TXNS);
  const [reserves] = useState(SEED_RESERVES);

  const totalCash = banks.reduce((s, b) => s + b.balance, 0);
  const totalReserved = reserves.reduce((s, r) => s + r.saved, 0);
  const totalAssets = assets.reduce((s, a) => s + a.units * a.last, 0);
  const netWorth = totalCash + totalAssets;

  const now = new Date('2026-05-04T10:00:00');
  const monthTxns = txns.filter((t) => t.date.startsWith('2026-05'));
  const monthSpend = monthTxns.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const monthIncome = monthTxns.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);

  const spentByCat: Record<string, number> = {};
  CATEGORIES.forEach((c) => { spentByCat[c.id] = 0; });
  monthTxns.forEach((t) => {
    if (t.cat && t.amount < 0) spentByCat[t.cat] += Math.abs(t.amount);
  });

  const daysLeft = daysLeftInMonth(now);
  const spendable = Math.max(0, totalCash - totalReserved);
  const safeDaily = Math.floor(spendable / daysLeft);
  const safeMonthly = Math.floor(spendable);

  const addTxn = (t: Omit<Txn, 'id'>) => {
    const id = 't' + Math.random().toString(36).slice(2, 8);
    setTxns((prev) => [{ ...t, id }, ...prev]);
  };

  const value: Store = {
    banks, assets, budgets, txns, reserves, addTxn,
    totalCash, totalReserved, totalAssets, netWorth,
    monthSpend, monthIncome, spentByCat,
    daysLeft, spendable, safeDaily, safeMonthly, now,
  };
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore(): Store {
  const v = useContext(StoreCtx);
  if (!v) throw new Error('useStore must be used inside <StoreProvider>');
  return v;
}
