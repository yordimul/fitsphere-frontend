"use client";

import { useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";
import { getUserSession } from "@/lib/auth";

const DEFAULT_COACHES = [
  "Coach Dawit Mekonnen",
  "Coach Selam Tadesse",
  "Coach Hana Girma",
];

const INITIAL_CLASSES = [
  {
    id: "cls-1",
    title: "Strength & Iron",
    coach: "Coach Selam Tadesse",
    time: "Tue / Thu • 05:30 PM",
    room: "Free-Weights Zone",
    booked: 10,
    capacity: 16,
    status: "active",
  },
  {
    id: "cls-2",
    title: "Partner HIIT Burn",
    coach: "Coach Dawit Mekonnen",
    time: "Mon / Wed / Fri • 07:00 AM",
    room: "Studio A",
    booked: 13,
    capacity: 16,
    status: "limited",
  },
  {
    id: "cls-3",
    title: "Core & Mat Mobility",
    coach: "Coach Hana Girma",
    time: "Saturday • 09:30 AM",
    room: "Recovery Studio B",
    booked: 7,
    capacity: 15,
    status: "active",
  },
];

export default function ClassesPage() {
  const [role, setRole] = useState("member");
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  const [coaches, setCoaches] = useState(DEFAULT_COACHES);
  const [bookedIds, setBookedIds] = useState([]);
  const [banner, setBanner] = useState("");

  // Admin form state
  const [title, setTitle] = useState("");
  const [coach, setCoach] = useState(DEFAULT_COACHES[0]);
  const [time, setTime] = useState("");
  const [room, setRoom] = useState("Studio A");
  const [capacity, setCapacity] = useState(16);

  useEffect(() => {
    const session = getUserSession();
    if (session?.role) setRole(session.role.toLowerCase());

    const savedClasses = JSON.parse(localStorage.getItem("fitsphere_classes") || "[]");
    if (savedClasses.length > 0) {
      setClasses(savedClasses);
    } else {
      localStorage.setItem("fitsphere_classes", JSON.stringify(INITIAL_CLASSES));
    }

    const savedBookings = JSON.parse(localStorage.getItem("fitsphere_bookings") || "[]");
    if (savedBookings.length > 0) {
      setBookedIds(savedBookings.map((b) => b.classId));
    }

    const savedStaff = JSON.parse(localStorage.getItem("fitsphere_staff") || "[]");
    if (savedStaff.length > 0) {
      const activeStaffCoaches = savedStaff
        .filter((person) => person.role === "trainer" && person.status === "active")
        .map((person) => person.name);

      if (activeStaffCoaches.length > 0) {
        const mergedCoaches = Array.from(
          new Set([...activeStaffCoaches, ...DEFAULT_COACHES])
        );
        setCoaches(mergedCoaches);
        setCoach(mergedCoaches[0]);
      }
    }
  }, []);

  const persistClasses = (updated) => {
    setClasses(updated);
    localStorage.setItem("fitsphere_classes", JSON.stringify(updated));
  };

  // ADMIN HANDLERS
  const handleAddClass = (e) => {
    e.preventDefault();
    if (!title.trim() || !time.trim()) return;

    const newClass = {
      id: `cls-${Date.now()}`,
      title: title.trim(),
      coach,
      time: time.trim(),
      room,
      booked: 0,
      capacity: Number(capacity) || 15,
      status: "active",
    };

    persistClasses([newClass, ...classes]);
    setTitle("");
    setTime("");
    setBanner(`Added "${newClass.title}" assigned to ${newClass.coach}.`);
  };

  const handleRemoveClass = (id) => {
    persistClasses(classes.filter((c) => c.id !== id));
    const savedBookings = JSON.parse(localStorage.getItem("fitsphere_bookings") || "[]");
    const filteredBookings = savedBookings.filter((b) => b.classId !== id);
    localStorage.setItem("fitsphere_bookings", JSON.stringify(filteredBookings));
    setBookedIds(filteredBookings.map((b) => b.classId));
    setBanner("Class removed from schedule.");
  };

  // MEMBER BOOKING HANDLER
  const handleBookClass = (cls) => {
    if (bookedIds.includes(cls.id)) return;

    const savedBookings = JSON.parse(localStorage.getItem("fitsphere_bookings") || "[]");
    const newBooking = {
      id: `bkg-${Date.now()}`,
      classId: cls.id,
      title: cls.title,
      coach: cls.coach,
      time: cls.time,
      room: cls.room,
      status: "confirmed",
    };

    const updatedBookings = [newBooking, ...savedBookings];
    localStorage.setItem("fitsphere_bookings", JSON.stringify(updatedBookings));
    setBookedIds(updatedBookings.map((b) => b.classId));

    const updatedClasses = classes.map((c) =>
      c.id === cls.id ? { ...c, booked: Math.min(c.capacity, c.booked + 1) } : c
    );
    persistClasses(updatedClasses);
    setBanner(`Spot reserved for ${cls.title} (${cls.time}) — included in your plan.`);
  };

  // ADMIN VIEW: Manage Classes
  if (role === "admin") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage Group Classes</h1>
          <p className="text-sm text-slate-500">
            Create new sessions, assign active trainers, and set studio capacities.
          </p>
        </div>

        {banner && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
            {banner}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Card title="Schedule New Class" subtitle="Publishes to member & trainer portals">
              <form onSubmit={handleAddClass} className="space-y-3.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Class Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Evening Kickboxing"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Assigned Coach ({coaches.length} active)
                  </label>
                  <select
                    value={coach}
                    onChange={(e) => setCoach(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  >
                    {coaches.map((coachName) => (
                      <option key={coachName} value={coachName}>
                        {coachName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Day & Time *
                  </label>
                  <input
                    type="text"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    placeholder="e.g. Mon / Wed • 06:00 PM"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Studio / Zone
                    </label>
                    <select
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                    >
                      <option>Studio A</option>
                      <option>Free-Weights Zone</option>
                      <option>Recovery Studio B</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Max Spots
                    </label>
                    <input
                      type="number"
                      min={4}
                      max={40}
                      value={capacity}
                      onChange={(e) => setCapacity(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Publish Class
                </Button>
              </form>
            </Card>
          </div>

          <div className="lg:col-span-8">
            <Card title="Active Studio Schedule" subtitle={`${classes.length} classes live`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-2.5 pr-4">Class & Coach</th>
                      <th className="py-2.5 pr-4">Schedule</th>
                      <th className="py-2.5 pr-4">Booked</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {classes.map((cls) => (
                      <tr key={cls.id}>
                        <td className="py-3 pr-4">
                          <p className="font-bold text-slate-900">{cls.title}</p>
                          <p className="text-xs text-slate-500">
                            {cls.coach} • {cls.room}
                          </p>
                        </td>
                        <td className="py-3 pr-4 text-xs text-slate-600">{cls.time}</td>
                        <td className="py-3 pr-4 font-semibold text-slate-800">
                          {cls.booked} / {cls.capacity}
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveClass(cls.id)}
                            className="rounded-lg border border-red-200 px-3 py-1 text-xs font-semibold text-red-600 hover:bg-red-50"
                          >
                            Remove
                          </button>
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

  // MEMBER VIEW: Book Classes
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Book Group Classes</h1>
          <p className="text-sm text-slate-500">
            All group sessions are included at no extra cost with Pro Athlete & Quarterly Unlimited.
          </p>
        </div>
        <span className="inline-flex w-fit items-center rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">
          0 ETB Extra • Included with Pro
        </span>
      </div>

      {banner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {banner}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {classes.map((cls) => {
          const isBooked = bookedIds.includes(cls.id);
          const spotsLeft = Math.max(0, cls.capacity - cls.booked);
          return (
            <Card
              key={cls.id}
              title={cls.title}
              subtitle={`${cls.coach} • ${cls.time}`}
              action={<StatusBadge status={spotsLeft <= 3 ? "limited" : "active"} />}
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <p className="text-xs text-slate-500">
                  {cls.room} • <strong className="text-slate-800">{spotsLeft} spots left</strong>
                </p>
                <span className="rounded-md bg-orange-100 px-2 py-0.5 text-[11px] font-bold text-orange-700">
                  Included with Pro
                </span>
              </div>
              <Button
                variant={isBooked ? "secondary" : "primary"}
                className="w-full"
                disabled={isBooked}
                onClick={() => handleBookClass(cls)}
              >
                {isBooked ? "✓ Spot Reserved" : "Reserve Spot"}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}