"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import { getUserSession } from "@/lib/auth";

export default function DashboardLayout({ children }) {
  const [session, setSession] = useState({
    role: "admin",
    name: "Yordanos M.",
  });

  useEffect(() => {
    const saved = getUserSession();
    if (saved) {
      setSession({
        role: saved.role || "admin",
        name: saved.name || "Yordanos M.",
      });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <Sidebar role={session.role} userName={session.name} />
      <main className="flex-1 p-6 lg:p-8">{children}</main>
    </div>
  );
}