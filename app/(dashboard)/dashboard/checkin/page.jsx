"use client";

import { useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const INITIAL_MEMBERS = [
  {
    id: "M-101",
    name: "Yordanos Mulugeta",
    plan: "Pro Athlete",
    status: "active",
    expiresIn: "18 days left",
  },
  {
    id: "M-102",
    name: "Abel Tadesse",
    plan: "Basic Monthly",
    status: "active",
    expiresIn: "9 days left",
  },
  {
    id: "M-103",
    name: "Rahel Kebede",
    plan: "Quarterly Unlimited",
    status: "expired",
    expiresIn: "Expired 3 days ago",
  },
  {
    id: "M-104",
    name: "Samuel Bekele",
    plan: "Pro Athlete",
    status: "active",
    expiresIn: "24 days left",
  },
];

const INITIAL_LOGS = [
  {
    id: "log-1",
    memberName: "Samuel Bekele",
    memberId: "M-104",
    plan: "Pro Athlete",
    time: "08:15 AM",
    result: "Checked In",
  },
  {
    id: "log-2",
    memberName: "Abel Tadesse",
    memberId: "M-102",
    plan: "Basic Monthly",
    time: "09:02 AM",
    result: "Checked In",
  },
];

export default function CheckInPage() {
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [selectedId, setSelectedId] = useState("M-101");
  const [searchQuery, setSearchQuery] = useState("");
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("fitsphere_members") || "[]");
    if (saved.length > 0) {
      const merged = [...saved, ...INITIAL_MEMBERS];
      setMembers(merged);
      setSelectedId(merged[0].id);
    }
  }, []);

  const filteredMembers = members.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedMember =
    members.find((m) => m.id === selectedId) || members[0];

  const handleCheckIn = () => {
    if (!selectedMember) return;

    if (selectedMember.status === "expired") {
      setAlert({
        type: "error",
        text: `Check-in blocked: ${selectedMember.name}'s (${selectedMember.id}) membership is expired.`,
      });
      return;
    }

    const nowTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newEntry = {
      id: `log-${Date.now()}`,
      memberName: selectedMember.name,
      memberId: selectedMember.id,
      plan: selectedMember.plan,
      time: nowTime,
      result: "Checked In",
    };

    setLogs((prev) => [newEntry, ...prev]);
    setAlert({
      type: "success",
      text: `${selectedMember.name} checked in at ${nowTime} (${selectedMember.plan}).`,
    });
  };

  const handleQuickRenew = (memberId) => {
    const updated = members.map((m) =>
      m.id === memberId
        ? { ...m, status: "active", expiresIn: "30 days left" }
        : m
    );
    setMembers(updated);

    const saved = JSON.parse(localStorage.getItem("fitsphere_members") || "[]");
    if (saved.length > 0) {
      const updatedSaved = saved.map((m) =>
        m.id === memberId
          ? { ...m, status: "active", expiresIn: "30 days left" }
          : m
      );
      localStorage.setItem("fitsphere_members", JSON.stringify(updatedSaved));
    }

    setAlert({
      type: "success",
      text: "Membership renewed for +30 days. You can now check in the member.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Front-Desk Check-In</h1>
          <p className="text-sm text-slate-500">
            Verify membership status and record daily member arrivals.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700">
          Today’s Check-Ins:{" "}
          <span className="text-base font-extrabold text-orange-600">{logs.length}</span>
        </div>
      </div>

      {alert && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            alert.type === "error"
              ? "border-red-200 bg-red-50 text-red-800"
              : "border-emerald-200 bg-emerald-50 text-emerald-800"
          }`}
        >
          {alert.text}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Member Search & Selection */}
        <div className="space-y-4 lg:col-span-5">
          <Card title="Select Member" subtitle="Search by name or member ID">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. Yordanos or M-105..."
              className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />

            <div className="space-y-2">
              {filteredMembers.map((member) => {
                const active = member.id === selectedMember?.id;
                return (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(member.id);
                      setAlert(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left transition ${
                      active
                        ? "border-orange-600 bg-orange-50/70"
                        : "border-slate-200 bg-white hover:bg-slate-50"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">{member.name}</p>
                      <p className="text-xs text-slate-500">
                        {member.id} • {member.plan}
                      </p>
                    </div>
                    <StatusBadge status={member.status} />
                  </button>
                );
              })}

              {filteredMembers.length === 0 && (
                <p className="py-6 text-center text-xs text-slate-500">
                  No members match "{searchQuery}".
                </p>
              )}
            </div>
          </Card>
        </div>

        {/* Right: Verification Panel + Today's Log */}
        <div className="space-y-6 lg:col-span-7">
          {selectedMember && (
            <Card
              title="Membership Verification"
              subtitle={`Member ID: ${selectedMember.id} • ${selectedMember.expiresIn}`}
              action={<StatusBadge status={selectedMember.status} />}
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-lg font-extrabold text-slate-900">
                    {selectedMember.name}
                  </p>
                  <p className="text-sm text-slate-600">
                    Plan: <span className="font-semibold">{selectedMember.plan}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedMember.status === "expired" && (
                    <Button
                      variant="secondary"
                      onClick={() => handleQuickRenew(selectedMember.id)}
                    >
                      Renew +30 Days
                    </Button>
                  )}
                  <Button onClick={handleCheckIn}>Confirm Check-In</Button>
                </div>
              </div>
            </Card>
          )}

          <Card
            title="Today’s Check-In Log"
            subtitle="Live front-desk arrival feed for today"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2.5 pr-4">Member</th>
                    <th className="py-2.5 pr-4">Plan</th>
                    <th className="py-2.5 pr-4">Time</th>
                    <th className="py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {logs.map((entry) => (
                    <tr key={entry.id}>
                      <td className="py-3 pr-4">
                        <p className="font-semibold text-slate-900">{entry.memberName}</p>
                        <p className="text-xs text-slate-400">{entry.memberId}</p>
                      </td>
                      <td className="py-3 pr-4 text-slate-600">{entry.plan}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-slate-600">
                        {entry.time}
                      </td>
                      <td className="py-3">
                        <StatusBadge status="active" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}