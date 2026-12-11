export const DEMO_EMAIL = "demo@onevision.in";
export const DEMO_PASSWORD = "Demo@123";
export const AUTH_KEY = "transportos-auth";
const USERS_KEY = "transportos-users";

export type SessionUser = {
  name: string;
  email: string;
  company: string;
  phone: string;
  role: string;
  logoUrl: string | null;
};

export type StoredUser = SessionUser & {
  password: string;
};

export const demoUser: SessionUser = {
  name: "Priya Nair",
  email: DEMO_EMAIL,
  company: "One Vision Logistics",
  phone: "9876543210",
  role: "Admin",
  logoUrl: null,
};

export function readSession(): SessionUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

export function writeSession(user: SessionUser) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(AUTH_KEY);
}

function readUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function saveRegisteredUser(user: StoredUser) {
  const users = readUsers().filter(
    (u) => u.email.toLowerCase() !== user.email.toLowerCase()
  );
  users.push(user);
  writeUsers(users);
}

export function authenticate(email: string, password: string): SessionUser | null {
  const normalized = email.trim().toLowerCase();

  if (normalized === DEMO_EMAIL && password === DEMO_PASSWORD) {
    const saved = readUsers().find((u) => u.email.toLowerCase() === DEMO_EMAIL);
    if (saved) {
      return {
        name: saved.name,
        email: saved.email,
        company: saved.company,
        phone: saved.phone || "",
        role: saved.role || "Admin",
        logoUrl: saved.logoUrl ?? null,
      };
    }
    return demoUser;
  }

  const found = readUsers().find(
    (u) => u.email.toLowerCase() === normalized && u.password === password
  );
  if (!found) return null;

  return {
    name: found.name,
    email: found.email,
    company: found.company,
    phone: found.phone || "",
    role: found.role || "Admin",
    logoUrl: found.logoUrl ?? null,
  };
}

export function validateRegistration(input: {
  companyName: string;
  adminName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}) {
  const errors: Record<string, string> = {};
  if (input.companyName.trim().length < 2) {
    errors.companyName = "Enter company / transport business name (min 2 characters).";
  }
  if (!/^[A-Za-z][A-Za-z .']{1,79}$/.test(input.adminName.trim())) {
    errors.adminName = "Enter admin full name using letters only.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Enter a valid work email address.";
  } else if (input.email.trim().toLowerCase() === DEMO_EMAIL) {
    errors.email = "This email is reserved for the sample workspace. Use your own email address.";
  } else if (readUsers().some((user) => user.email.toLowerCase() === input.email.trim().toLowerCase())) {
    errors.email = "An account already uses this email. Sign in instead.";
  }
  if (!/^[6-9]\d{9}$/.test(input.phone.replace(/\D/g, "").slice(-10))) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }
  if (
    input.password.length < 8 ||
    !/[A-Za-z]/.test(input.password) ||
    !/\d/.test(input.password)
  ) {
    errors.password =
      "Password must be at least 8 characters with letters and numbers.";
  }
  if (input.password !== input.confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
  return errors;
}
