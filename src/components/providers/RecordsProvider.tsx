
import { seedRecords, type RecordRow } from "@/lib/demo-data";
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
};

const RecordsContext = createContext<Ctx | null>(null);
const RECORDS_KEY = "transportos-records";

function readRecords() {
  try {
    const saved = localStorage.getItem(RECORDS_KEY);
    return saved ? { ...seedRecords, ...JSON.parse(saved) } as typeof seedRecords : seedRecords;
  } catch {
    return seedRecords;
  }
}

export function RecordsProvider({ children }: { children: ReactNode }) {
  const [store, setStore] = useState(readRecords);

  useEffect(() => {
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(store));
    } catch {
      // Keep the current session usable when browser storage is unavailable.
    }
  }, [store]);

  const get = useCallback((key: string) => store[key] ?? [], [store]);

  const add = useCallback((key: string, cells: string[], status = "Open") => {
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
  }, []);

  const value = useMemo(() => ({ get, add }), [get, add]);
  return (
    <RecordsContext.Provider value={value}>{children}</RecordsContext.Provider>
  );
}

export function useRecords() {
  const ctx = useContext(RecordsContext);
  if (!ctx) throw new Error("useRecords must be used within RecordsProvider");
  return ctx;
}
