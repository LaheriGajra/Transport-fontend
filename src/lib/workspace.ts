import { DEMO_EMAIL } from "@/lib/auth";

const SESSION_KEY = "transportos-auth";

export function currentWorkspaceEmail() {
  if (typeof window === "undefined") return "";
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null") as { email?: string } | null;
    return session?.email?.trim().toLowerCase() || "";
  } catch {
    return "";
  }
}

export function workspaceStorageKey(base: string, email = currentWorkspaceEmail()) {
  const normalized = email.trim().toLowerCase();
  if (!normalized || normalized === DEMO_EMAIL) return base;
  return `${base}:${encodeURIComponent(normalized)}`;
}

export function isDemoWorkspace(email = currentWorkspaceEmail()) {
  return email.trim().toLowerCase() === DEMO_EMAIL;
}
