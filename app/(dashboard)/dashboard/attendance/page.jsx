"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const INITIAL_ROSTERS = [
  {
    id: "cls-1",
    title: "Morning HIIT Burn",
    schedule: "Today • 07:00 AM • Studio A",
    attendees: [
      { id: "M-101", name: "Yordanos Mulugeta", plan: "Pro Athlete", present: true },
      { id: "M-102", name: "Abel Tadesse", plan: "Basic Monthly", present: true },
      { id: "M-104", name: "Samuel Bekele", plan: "Pro Athlete", present: false },
      { id: "M-105", name: "Meron Girma", plan: "Quarterly Unlimited", present: true },
    ],
  },
  {
    id: "cls-2",
    title: "Strength & Iron Conditioning",
    schedule: "Today • 05:30 PM • Free-Weights Zone",
    attendees: [
      { id: "M-101", name: "Yordanos Mulugeta", plan: "Pro Athlete", present: true },
      { id: "M-104", name: "Samuel Bekele", plan: "Pro Athlete", present: true },
      { id: "M-106", name: "Dawit Mekonnen", plan: "Quarterly Unlimited", present: false },
    ],
  },
  {
    id: "cls-3",
    title: "Core & Mat Mobility",
    schedule: "Tomorrow • 09:30 AM • Recovery Studio B",
    attendees: [
      { id: "M-102", name: "Abel Tadesse", plan: "Basic Monthly", present: false },
      { id: "M-105", name: "Meron Girma", plan: "Quarterly Unlimited", present: false },
    ],
  },
];

export default function TrainerAttendancePage() {
  const [rosters, setRosters] = useState(INITIAL_ROSTERS);
  const [selectedClassId, setSelectedClassId] = useState("cls-1");
  const [coachNote, setCoachNote] = useState("");
  const [savedBanner, setSavedBanner] = useState("");

  const activeClass =
    rosters.find((c) => c.id === selectedClassId) || rosters[0];

  const presentCount = activeClass.attendees.filter((a) => a.present).length;

  const toggleAttendance = (memberId) => {
    setSavedBanner("");
    setRosters((prev) =>
      prev.map((cls) =>
        cls.id === activeClass.id
          ? {
              ...cls,
              attendees: cls.attendees.map((att) =>
                att.id === memberId ? { ...att, present: !att.present } : att
              ),
            }
          : cls
      )
    );
  };

  const markAllPresent = () => {
    setSavedBanner("");
    setRosters((prev) =>
      prev.map((cls) =>
        cls.id === activeClass.id
          ? {
              ...cls,
              attendees: cls.attendees.map((att) => ({ ...att, present: true })),
            }
          : cls
      )
    );
  };

  const handleSaveRoster = () => {
    setSavedBanner(
      `Attendance saved for ${activeClass.title}: ${presentCount}/${activeClass.attendees.length} members present.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Class Roster & Attendance</h1>
          <p className="text-sm text-slate-500">
            Select a class session and check off attending members.
          </p>
        </div>

        {/* Class Switcher Pills */}
        <div className="flex flex-wrap gap-2">
          {rosters.map((cls) => (
            <button
              key={cls.id}
              type="button"
              onClick={() => {
                setSelectedClassId(cls.id);
                setSavedBanner("");
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                cls.id === activeClass.id
                  ? "bg-orange-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cls.title}
            </button>
          ))}
        </div>
      </div>

      {savedBanner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {savedBanner}
        </div>
      )}

      <Card
        title={activeClass.title}
        subtitle={activeClass.schedule}
        action={
          <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-800">
            Present: {presentCount} / {activeClass.attendees.length}
          </span>
        }
      >
        <div className="mb-4 flex justify-end">
          <Button variant="secondary" className="text-xs" onClick={markAllPresent}>
            Mark All Present
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-2.5 pr-4">Athlete</th>
                <th className="py-2.5 pr-4">Membership</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Attendance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeClass.attendees.map((athlete) => (
                <tr key={athlete.id}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-slate-900">{athlete.name}</p>
                    <p className="text-xs text-slate-400">{athlete.id}</p>
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{athlete.plan}</td>
                  <td className="py-3 pr-4">
                    <StatusBadge status={athlete.present ? "active" : "expired"} />
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() => toggleAttendance(athlete.id)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                        athlete.present
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                      }`}
                    >
                      {athlete.present ? "✓ Present" : "Mark Present"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Session Workout / Coach Notes */}
        <div className="mt-6 border-t border-slate-200 pt-5 space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
            Session Notes (Optional)
          </label>
          <textarea
            rows={2}
            value={coachNote}
            onChange={(e) => setCoachNote(e.target.value)}
            placeholder="e.g. Completed 4 rounds of kettlebell circuits; 2 beginners scaled weights."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
          <div className="flex justify-end">
            <Button onClick={handleSaveRoster}>Save Attendance Sheet</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}