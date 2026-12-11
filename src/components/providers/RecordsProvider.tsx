
import { seedRecords, type RecordRow } from "@/lib/demo-data";
import { useAuth } from "@/components/providers/AuthProvider";
import { isDemoWorkspace, workspaceStorageKey } from "@/lib/workspace";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
  type ReactNode,
} from "react";

type Ctx = {
  get: (key: string) => RecordRow[];
  add: (key: string, cells: string[], status?: string) => void;
  update: (key: string, id: string, cells: string[], status?: string) => void;
};

const RecordsContext = createContext<Ctx | null>(null);
const RECORDS_KEY = "transportos-records";

function readRecords(email: string) {
  const seed = isDemoWorkspace(email) ? seedRecords : {};
  try {
    const saved = localStorage.getItem(workspaceStorageKey(RECORDS_KEY, email));
    return saved ? { ...seed, ...JSON.parse(saved) } as typeof seedRecords : seed;
  } catch {
    return seed;
  }
}

export function RecordsProvider({ children }: { children: ReactNode }) {
  const { user, ready } = useAuth();
  const email = user?.email.trim().toLowerCase() || "";
  const [store, setStore] = useState<Record<string, RecordRow[]>>({});
  const [loadedEmail, setLoadedEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    setStore(email ? readRecords(email) : {});
    setLoadedEmail(email);
  }, [email, ready]);

  useEffect(() => {
    if (!ready || !email || loadedEmail !== email) return;
    try {
      localStorage.setItem(workspaceStorageKey(RECORDS_KEY, email), JSON.stringify(store));
    } catch {
      // Keep the current session usable when browser storage is unavailable.
    }
  }, [email, loadedEmail, ready, store]);

  const get = useCallback((key: string) => loadedEmail === email ? store[key] ?? [] : [], [email, loadedEmail, store]);

  const add = useCallback((key: string, cells: string[], status = "Open") => {
    if (!email || loadedEmail !== email) return;
    setStore((prev) => {
      const list = prev[key] ?? [];
      const id = `${key.slice(0, 2).toUpperCase()}-${1000 + list.length + 1}`;
      const next: RecordRow = {
        id,
        cells: [id, ...cells.slice(1)],
        status,
      };
      if (cells[0] && !cells[0].startsWith("New")) {
        next.cells = cells;
      }
      return { ...prev, [key]: [next, ...list] };
    });
  }, [email, loadedEmail]);

  const update = useCallback((key: string, id: string, cells: string[], status?: string) => {
    if (!email || loadedEmail !== email) return;
    setStore((prev) => ({
      ...prev,
      [key]: (prev[key] ?? []).map((row) => row.id === id ? { ...row, cells, status: status ?? row.status } : row),
    }));
  }, [email, loadedEmail]);

  const value = useMemo(() => ({ get, add, update }), [get, add, update]);
  return (
    <RecordsContext.Provider value={value}>{children}</RecordsContext.Provider>
  );
}

export function useRecords() {
  const ctx = useContext(RecordsContext);
  if (!ctx) throw new Error("useRecords must be used within RecordsProvider");
  return ctx;
}
