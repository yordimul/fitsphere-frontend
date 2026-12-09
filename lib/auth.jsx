const STORAGE_KEY = "fitsphere_user";

export const DEMO_ACCOUNTS = {
  member: {
    name: "Yordanos Mulugeta",
    email: "member@fitsphere.com",
    role: "member",
    redirectTo: "/dashboard",
  },
  receptionist: {
    name: "Sara Alemu",
    email: "frontdesk@fitsphere.com",
    role: "receptionist",
    redirectTo: "/dashboard/checkin",
  },
  trainer: {
    name: "Coach Dawit",
    email: "dawit@fitsphere.com",
    role: "trainer",
    redirectTo: "/dashboard",
  },
  admin: {
    name: "Admin Manager",
    email: "admin@fitsphere.com",
    role: "admin",
    redirectTo: "/dashboard",
  },
};

export function saveUserSession(user) {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}

export function getUserSession() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearUserSession() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
}