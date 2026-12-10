"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const INITIAL_MEMBERS = [
  {
    id: "M-101",
    name: "Yordanos Mulugeta",
    phone: "+251 91 123 4567",
    plan: "Pro Athlete",
    status: "active",
    expiresIn: "18 days left",
  },
  {
    id: "M-102",
    name: "Abel Tadesse",
    phone: "+251 91 234 5678",
    plan: "Basic Monthly",
    status: "active",
    expiresIn: "9 days left",
  },
  {
    id: "M-103",
    name: "Rahel Kebede",
    phone: "+251 91 345 6789",
    plan: "Quarterly Unlimited",
    status: "expired",
    expiresIn: "Expired 3 days ago",
  },
  {
    id: "M-104",
    name: "Samuel Bekele",
    phone: "+251 91 456 7890",
    plan: "Pro Athlete",
    status: "active",
    expiresIn: "24 days left",
  },
];

export default function ReceptionMembersPage() {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("fitsphere_members") || "[]");
    if (saved.length > 0) {
      setMembers([...saved, ...INITIAL_MEMBERS]);
    }
  }, []);

  const visibleMembers = members.filter((m) => {
    const matchesFilter = filter === "all" || m.status === filter;
    const matchesQuery =
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.id.toLowerCase().includes(query.toLowerCase());
    return matchesFilter && matchesQuery;
  });

  const handleRenew = (id) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: "active", expiresIn: "30 days left" } : m
      )
    );

    const saved = JSON.parse(localStorage.getItem("fitsphere_members") || "[]");
    if (saved.length > 0) {
      const updatedSaved = saved.map((m) =>
        m.id === id ? { ...m, status: "active", expiresIn: "30 days left" } : m
      );
      localStorage.setItem("fitsphere_members", JSON.stringify(updatedSaved));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Member Directory</h1>
          <p className="text-sm text-slate-500">
            Look up member plans, spot expired passes, and process renewals.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/register-member">
            <Button variant="secondary">+ Register Walk-In</Button>
          </Link>
          <Link href="/dashboard/checkin">
            <Button>Go to Check-In</Button>
          </Link>
        </div>
      </div>

      <Card title="All Registered Members" subtitle={`${visibleMembers.length} shown`}>
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search member name or ID..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm sm:max-w-xs focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />

          <div className="flex gap-2">
            {["all", "active", "expired"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                  filter === tab
                    ? "bg-orange-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2.5 pr-4">Member</th>
                <th className="py-2.5 pr-4">Plan</th>
                <th className="py-2.5 pr-4">Validity</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleMembers.map((member) => (
                <tr key={member.id}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-slate-900">{member.name}</p>
                    <p className="text-xs text-slate-400">
                      {member.id} • {member.phone}
                    </p>
                  </td>
                  <td className="py-3 pr-4 text-slate-700">{member.plan}</td>
                  <td className="py-3 pr-4 text-xs text-slate-600">
                    {member.expiresIn}
                  </td>
                  <td className="py-3 pr-4">
                    <StatusBadge status={member.status} />
                  </td>
                  <td className="py-3 text-right">
                    {member.status === "expired" ? (
                      <Button
                        className="px-3 py-1.5 text-xs"
                        onClick={() => handleRenew(member.id)}
                      >
                        Renew +30d
                      </Button>
                    ) : (
                      <Link href="/dashboard/checkin">
                        <Button variant="secondary" className="px-3 py-1.5 text-xs">
                          Check In
                        </Button>
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}