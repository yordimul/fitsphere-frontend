"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ROLE_LINKS = {
  member: [
    { href: "/dashboard", label: "Overview" },
    { href: "/dashboard/classes", label: "Book Classes" },
    { href: "/dashboard/bookings", label: "My Bookings" },
    { href: "/dashboard/membership", label: "Membership" },
  ],
  trainer: [
    { href: "/dashboard", label: "My Schedule" },
    { href: "/dashboard/attendance", label: "Class Roster" },
  ],
receptionist: [
    { href: "/dashboard/checkin", label: "Front Desk Check-In" },
    { href: "/dashboard/members", label: "Member Lookup" },
    { href: "/dashboard/register-member", label: "Register Member" },
  ],
admin: [
    { href: "/dashboard", label: "Admin Overview" },
    { href: "/dashboard/members", label: "Members" },
    { href: "/dashboard/classes", label: "Manage Classes" },
    { href: "/dashboard/plans", label: "Membership Plans" },
    { href: "/dashboard/staff", label: "Staff & Coaches" },
  ],
};

export default function Sidebar({ role = "member", userName = "Yordanos M." }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const links = ROLE_LINKS[role] || ROLE_LINKS.member;

  const navContent = (
    <div className="flex h-full flex-col justify-between bg-slate-900 p-4 text-slate-200">
      <div>
        {/* Brand */}
        <Link href="/" className="mb-6 flex items-center gap-2.5 px-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-sm font-black text-white">
            FS
          </div>
          <span className="text-lg font-extrabold tracking-tight text-white">
            Fit<span className="text-orange-500">Sphere</span>
          </span>
        </Link>

        {/* Role Badge */}
        <div className="mb-4 px-2">
          <span className="inline-block rounded-md bg-slate-800 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-400">
            {role} Portal
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-orange-600 text-white font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Footer */}
      <div className="border-t border-slate-800 pt-4">
        <p className="truncate px-2 text-sm font-semibold text-white">{userName}</p>
        <Link
          href="/login"
          className="mt-2 block rounded-lg px-2 py-1.5 text-xs font-medium text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          Sign out
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3 text-white lg:hidden">
        <span className="text-lg font-extrabold">
          Fit<span className="text-orange-500">Sphere</span>
        </span>
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 h-full w-64">{navContent}</aside>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>
    </>
  );
}