"use client";

import {
  authenticate,
  clearSession,
  demoUser,
  readSession,
  saveRegisteredUser,
  writeSession,
  type SessionUser,
} from "@/lib/auth";
import { syncLetterheadFromUser } from "@/lib/company";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type RegisterInput = {
  companyName: string;
  adminName: string;
  email: string;
  phone: string;
  password: string;
  logoUrl?: string | null;
};

type Ctx = {
  user: SessionUser | null;
  ready: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (input: RegisterInput) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (patch: Partial<SessionUser>) => void;
};

const AuthContext = createContext<Ctx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const session = readSession();
    setUser(session);
    if (session) syncLetterheadFromUser(session);
    setReady(true);
  }, []);

  const login = useCallback((email: string, password: string) => {
    const session = authenticate(email, password);
    if (!session) {
      return {
        ok: false,
        error:
          "Invalid login. Use demo@onevision.in / Demo@123 or your registered account.",
      };
    }
    writeSession(session);
    syncLetterheadFromUser(session);
    setUser(session);
    return { ok: true };
  }, []);

  const register = useCallback((input: RegisterInput) => {
    const session: SessionUser = {
      ...demoUser,
      name: input.adminName.trim(),
      email: input.email.trim().toLowerCase(),
      company: input.companyName.trim(),
      phone: input.phone.replace(/\D/g, "").slice(-10),
      logoUrl: input.logoUrl ?? null,
      role: "Admin",
    };
    saveRegisteredUser({ ...session, password: input.password });
    writeSession(session);
    syncLetterheadFromUser(session);
    setUser(session);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    clearSession();
    setUser(null);
  }, []);

  const updateProfile = useCallback((patch: Partial<SessionUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...patch };
      writeSession(next);
      syncLetterheadFromUser(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ user, ready, login, register, logout, updateProfile }),
    [user, ready, login, register, logout, updateProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
