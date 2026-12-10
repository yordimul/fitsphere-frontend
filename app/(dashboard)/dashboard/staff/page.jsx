"use client";

import { useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const INITIAL_STAFF = [
  {
    id: "STF-01",
    name: "Coach Dawit Mekonnen",
    email: "dawit@fitsphere.et",
    phone: "+251 91 110 2233",
    role: "trainer",
    specialty: "HIIT & Strength Conditioning",
    shift: "Morning (06:00 AM – 02:00 PM)",
    status: "active",
  },
  {
    id: "STF-02",
    name: "Coach Selam Tadesse",
    email: "selam@fitsphere.et",
    phone: "+251 91 220 3344",
    role: "trainer",
    specialty: "Olympic Lifting & Hypertrophy",
    shift: "Evening (02:00 PM – 10:00 PM)",
    status: "active",
  },
  {
    id: "STF-03",
    name: "Sara Bekele",
    email: "sara.desk@fitsphere.et",
    phone: "+251 91 330 4455",
    role: "receptionist",
    specialty: "Front Desk & Member Onboarding",
    shift: "Morning (06:00 AM – 02:00 PM)",
    status: "active",
  },
  {
    id: "STF-04",
    name: "Coach Hana Girma",
    email: "hana@fitsphere.et",
    phone: "+251 91 440 5566",
    role: "trainer",
    specialty: "Core, Mobility & Recovery",
    shift: "Flexible / Weekend",
    status: "active",
  },
];

export default function AdminStaffPage() {
  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [filterRole, setFilterRole] = useState("all");
  const [banner, setBanner] = useState("");
  const [error, setError] = useState("");

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [staffRole, setStaffRole] = useState("trainer");
  const [specialty, setSpecialty] = useState("");
  const [shift, setShift] = useState("Morning (06:00 AM – 02:00 PM)");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("fitsphere_staff") || "[]");
    if (saved.length > 0) {
      setStaffList(saved);
    }
  }, []);

  const saveStaff = (updated) => {
    setStaffList(updated);
    localStorage.setItem("fitsphere_staff", JSON.stringify(updated));
  };

  const handleAddStaff = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in full name, email, and phone number.");
      return;
    }

    const formattedName =
      staffRole === "trainer" && !name.trim().toLowerCase().startsWith("coach")
        ? `Coach ${name.trim()}`
        : name.trim();

    const newMember = {
      id: `STF-0${staffList.length + 1}`,
      name: formattedName,
      email: email.trim(),
      phone: phone.trim(),
      role: staffRole,
      specialty:
        specialty.trim() ||
        (staffRole === "trainer"
          ? "General Strength & Conditioning"
          : "Front Desk & Check-In"),
      shift,
      status: "active",
    };

    saveStaff([newMember, ...staffList]);
    setName("");
    setEmail("");
    setPhone("");
    setSpecialty("");
    setBanner(
      `Added ${newMember.name} as a ${
        newMember.role === "trainer" ? "Coach" : "Receptionist"
      }.`
    );
  };

  const toggleStatus = (id) => {
    const updated = staffList.map((s) =>
      s.id === id
        ? { ...s, status: s.status === "active" ? "expired" : "active" }
        : s
    );
    saveStaff(updated);
  };

  const visibleStaff = staffList.filter(
    (s) => filterRole === "all" || s.role === filterRole
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Staff & Coaches</h1>
        <p className="text-sm text-slate-500">
          Add new trainers and front-desk receptionists, assign shifts, and manage access.
        </p>
      </div>

      {banner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {banner}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Add Coach / Receptionist Form */}
        <div className="lg:col-span-5">
          <Card
            title="Register Staff Member"
            subtitle="Create a Coach or Receptionist profile"
          >
            <form onSubmit={handleAddStaff} className="space-y-4">
              {/* Role Selector */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Staff Role *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setStaffRole("trainer")}
                    className={`rounded-lg border py-2.5 text-xs font-bold transition ${
                      staffRole === "trainer"
                        ? "border-orange-600 bg-orange-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Coach / Trainer
                  </button>
                  <button
                    type="button"
                    onClick={() => setStaffRole("receptionist")}
                    className={`rounded-lg border py-2.5 text-xs font-bold transition ${
                      staffRole === "receptionist"
                        ? "border-orange-600 bg-orange-600 text-white"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    Receptionist
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={
                    staffRole === "trainer" ? "e.g. Biruk Alemu" : "e.g. Tigist Haile"
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="staff@fitsphere.et"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 91 000 0000"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {staffRole === "trainer" ? "Training Specialty" : "Desk Responsibility"}
                </label>
                <input
                  type="text"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  placeholder={
                    staffRole === "trainer"
                      ? "e.g. Boxing, HIIT, CrossFit"
                      : "e.g. Evening Check-In & Renewals"
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Assigned Shift
                </label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                >
                  <option>Morning (06:00 AM – 02:00 PM)</option>
                  <option>Evening (02:00 PM – 10:00 PM)</option>
                  <option>Flexible / Weekend</option>
                </select>
              </div>

              <Button type="submit" className="w-full py-2.5">
                Add {staffRole === "trainer" ? "Coach" : "Receptionist"}
              </Button>
            </form>
          </Card>
        </div>

        {/* Right: Active Staff Directory */}
        <div className="lg:col-span-7">
          <Card
            title="Club Staff Directory"
            subtitle={`${visibleStaff.length} staff members`}
          >
            {/* Filter Tabs */}
            <div className="mb-4 flex gap-2">
              {[
                { id: "all", label: "All Staff" },
                { id: "trainer", label: "Coaches" },
                { id: "receptionist", label: "Receptionists" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterRole(tab.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    filterRole === tab.id
                      ? "bg-orange-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2.5 pr-4">Staff Member</th>
                    <th className="py-2.5 pr-4">Role & Specialty</th>
                    <th className="py-2.5 pr-4">Status</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleStaff.map((person) => (
                    <tr key={person.id}>
                      <td className="py-3 pr-4">
                        <p className="font-bold text-slate-900">{person.name}</p>
                        <p className="text-xs text-slate-400">
                          {person.id} • {person.phone}
                        </p>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-bold uppercase text-slate-700">
                          {person.role === "trainer" ? "Coach" : "Receptionist"}
                        </span>
                        <p className="mt-1 text-xs text-slate-600">{person.specialty}</p>
                        <p className="text-[11px] text-slate-400">{person.shift}</p>
                      </td>
                      <td className="py-3 pr-4">
                        <StatusBadge status={person.status} />
                      </td>
                      <td className="py-3 text-right">
                        <Button
                          variant="secondary"
                          className="px-3 py-1.5 text-xs"
                          onClick={() => toggleStatus(person.id)}
                        >
                          {person.status === "active" ? "Deactivate" : "Activate"}
                        </Button>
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