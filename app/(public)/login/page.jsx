"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { saveUserSession } from "@/lib/auth";
import Button from "@/components/ui/Button";

const DEMO_USERS = {
  member: { name: "Yordanos M.", email: "member@fitsphere.et", role: "member" },
  receptionist: { name: "Sara Bekele", email: "desk@fitsphere.et", role: "receptionist" },
  trainer: { name: "Coach Dawit", email: "dawit@fitsphere.et", role: "trainer" },
  admin: { name: "Admin Manager", email: "admin@fitsphere.et", role: "admin" },
};

export default function LoginPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState("admin");
  const [email, setEmail] = useState(DEMO_USERS.admin.email);
  const [password, setPassword] = useState("fitsphere123");

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setEmail(DEMO_USERS[role].email);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const chosen = DEMO_USERS[selectedRole];
    saveUserSession({
      name: chosen.name,
      email: email || chosen.email,
      role: chosen.role,
    });

    // Receptionist lands directly on Check-In; all other roles land on /dashboard
    if (chosen.role === "receptionist") {
      router.push("/dashboard/checkin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-white shadow-xl">
        <Link href="/" className="mb-6 inline-flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-600 font-black">
            FS
          </div>
          <span className="text-xl font-extrabold">
            Fit<span className="text-orange-500">Sphere</span>
          </span>
        </Link>

        <h1 className="text-2xl font-bold">Sign in to FitSphere</h1>
        <p className="mt-1 text-sm text-slate-400">
          Choose a portal role to test its dashboard.
        </p>

        {/* Role Selector Buttons */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          {Object.keys(DEMO_USERS).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => handleRoleSelect(role)}
              className={`rounded-lg border px-3 py-2 text-xs font-bold uppercase tracking-wider transition ${
                selectedRole === role
                  ? "border-orange-500 bg-orange-600 text-white"
                  : "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
              required
            />
          </div>

          <Button type="submit" className="w-full py-2.5">
            Sign In as {selectedRole.toUpperCase()}
          </Button>
        </form>
      </div>
    </div>
  );
}