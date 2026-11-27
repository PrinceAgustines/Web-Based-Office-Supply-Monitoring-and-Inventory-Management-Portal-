import { createContext, useContext, useState, ReactNode } from "react";

export interface Supply {
  id: string;
  name: string;
  category: string;
  description: string;
  qty: number;
  min: number;
}
export interface Txn {
  id: string;
  date: string;
  itemId: string;
  itemName: string;
  type: "IN" | "OUT";
  qty: number;
  remarks: string;
  user: string;
}
export interface User {
  username: string;
  name: string;
  role: string;
  email: string;
  password: string;
}

export const CATEGORIES = ["Paper", "Writing", "Filing", "Printing", "Desk Items", "Cleaning"];

const USERS: User[] = [
  { username: "sa.santos", name: "Maria Santos", role: "Student Assistant 1", email: "m.santos@dlc.edu.ph", password: "assist123" },
  { username: "sa.reyes", name: "John Reyes", role: "Student Assistant 2", email: "j.reyes@dlc.edu.ph", password: "assist123" },
  { username: "sa.cruz", name: "Ana Cruz", role: "Student Assistant 3", email: "a.cruz@dlc.edu.ph", password: "assist123" },
];

const today = () => new Date().toISOString().slice(0, 10);

const SEED: Supply[] = [
  { id: "1", name: "Bond Paper A4 (ream)", category: "Paper", description: "80gsm, 500 sheets per ream", qty: 42, min: 20 },
  { id: "2", name: "Ballpoint Pen, Black", category: "Writing", description: "Box of 12", qty: 8, min: 10 },
  { id: "3", name: "Folder, Long Brown", category: "Filing", description: "Pack of 50", qty: 15, min: 10 },
  { id: "4", name: "Printer Ink Cartridge", category: "Printing", description: "Black, compatible with office printers", qty: 3, min: 4 },
  { id: "5", name: "Stapler Wire No. 35", category: "Desk Items", description: "Box of 1000", qty: 25, min: 12 },
  { id: "6", name: "Correction Tape", category: "Writing", description: "Single roll", qty: 4, min: 6 },
  { id: "7", name: "Sticky Notes 3x3", category: "Paper", description: "Pad of 100 sheets", qty: 30, min: 10 },
  { id: "8", name: "Disinfectant Wipes", category: "Cleaning", description: "Canister of 80", qty: 10, min: 10 },
];

const d = (n: number) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
const SEED_TXNS: Txn[] = [
  { id: "t1", date: d(0), itemId: "2", itemName: "Ballpoint Pen, Black", type: "OUT", qty: 4, remarks: "Faculty request", user: "Maria Santos" },
  { id: "t2", date: d(1), itemId: "1", itemName: "Bond Paper A4 (ream)", type: "IN", qty: 20, remarks: "Monthly delivery", user: "John Reyes" },
  { id: "t3", date: d(2), itemId: "4", itemName: "Printer Ink Cartridge", type: "OUT", qty: 2, remarks: "IT lab printer", user: "Ana Cruz" },
  { id: "t4", date: d(3), itemId: "6", itemName: "Correction Tape", type: "OUT", qty: 3, remarks: "Admin office", user: "Maria Santos" },
  { id: "t5", date: d(5), itemId: "3", itemName: "Folder, Long Brown", type: "IN", qty: 10, remarks: "Restock", user: "John Reyes" },
  { id: "t6", date: d(6), itemId: "7", itemName: "Sticky Notes 3x3", type: "OUT", qty: 5, remarks: "Registrar", user: "Ana Cruz" },
];

interface Store {
  user: User | null;
  login: (u: string, p: string) => boolean;
  logout: () => void;
  supplies: Supply[];
  txns: Txn[];
  addSupply: (s: Omit<Supply, "id">) => void;
  updateSupply: (id: string, s: Omit<Supply, "id">) => void;
  deleteSupply: (id: string) => void;
  move: (type: "IN" | "OUT", itemId: string, qty: number, date: string, remarks: string) => string | null;
}

const Ctx = createContext<Store | null>(null);
export const useStore = () => useContext(Ctx)!;
export const isLow = (s: Supply) => s.qty <= s.min;
export { today };

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [supplies, setSupplies] = useState<Supply[]>(SEED);
  const [txns, setTxns] = useState<Txn[]>(SEED_TXNS);

  const store: Store = {
    user,
    supplies,
    txns,
    login: (u, p) => {
      const found = USERS.find((x) => x.username === u.trim() && x.password === p);
      if (found) setUser(found);
      return !!found;
    },
    logout: () => setUser(null),
    addSupply: (s) => setSupplies((p) => [...p, { ...s, id: String(Date.now()) }]),
    updateSupply: (id, s) => setSupplies((p) => p.map((x) => (x.id === id ? { ...s, id } : x))),
    deleteSupply: (id) => setSupplies((p) => p.filter((x) => x.id !== id)),
    move: (type, itemId, qty, date, remarks) => {
      const item = supplies.find((s) => s.id === itemId);
      if (!item) return "Please select a supply item.";
      if (!Number.isInteger(qty) || qty <= 0) return "Quantity must be a whole number greater than zero.";
      if (!date) return "Please choose a date.";
      if (type === "OUT" && qty > item.qty) return `Cannot release ${qty}. Only ${item.qty} available.`;
      setSupplies((p) => p.map((s) => (s.id === itemId ? { ...s, qty: s.qty + (type === "IN" ? qty : -qty) } : s)));
      setTxns((p) => [
        { id: "t" + Date.now(), date, itemId, itemName: item.name, type, qty, remarks: remarks.trim() || "-", user: user?.name ?? "Unknown" },
        ...p,
      ]);
      return null;
    },
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
