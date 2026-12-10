"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";
import { getUserSession } from "@/lib/auth";

const DEFAULT_TRAINER_SCHEDULE = [
  {
    id: "cls-1",
    title: "Strength & Iron",
    day: "Tue / Thu • 05:30 PM",
    room: "Free-Weights Zone",
    booked: 10,
    capacity: 16,
    status: "active",
  },
  {
    id: "cls-2",
    title: "Partner HIIT Burn",
    day: "Mon / Wed / Fri • 07:00 AM",
    room: "Studio A",
    booked: 13,
    capacity: 16,
    status: "limited",
  },
  {
    id: "cls-3",
    title: "Core & Mat Mobility",
    day: "Saturday • 09:30 AM",
    room: "Recovery Studio B",
    booked: 7,
    capacity: 15,
    status: "active",
  },
];

const RECENT_ACTIVITY = [
  {
    id: "act-1",
    text: "New Pro Athlete pass activated for Meron Girma (M-105)",
    time: "12 mins ago",
    type: "active",
  },
  {
    id: "act-2",
    text: "Coach Dawit saved attendance for Morning HIIT Burn (14/16)",
    time: "1 hour ago",
    type: "active",
  },
  {
    id: "act-3",
    text: "Rahel Kebede (M-103) membership expired — renewal reminder queued",
    time: "3 hours ago",
    type: "expired",
  },
];

export default function DashboardOverviewPage() {
  const [user, setUser] = useState(null);
  const [trainerSchedule, setTrainerSchedule] = useState(DEFAULT_TRAINER_SCHEDULE);
  const [upcomingCount, setUpcomingCount] = useState(0);

  useEffect(() => {
    const session = getUserSession();
    if (session?.role) {
      setUser(session);
    } else {
      const rawUser =
        localStorage.getItem("fitsphere_user") ||
        localStorage.getItem("user") ||
        localStorage.getItem("currentUser");

      if (rawUser) {
        try {
          setUser(JSON.parse(rawUser));
        } catch {
          // ignore parse error
        }
      }
    }

    const savedClasses = JSON.parse(localStorage.getItem("fitsphere_classes") || "[]");
    if (savedClasses.length > 0) {
      setTrainerSchedule(
        savedClasses.map((cls) => ({
          id: cls.id,
          title: cls.title,
          day: cls.time || cls.day,
          room: cls.room,
          booked: cls.booked ?? 0,
          capacity: cls.capacity ?? 16,
          status:
            (cls.booked ?? 0) >= (cls.capacity ?? 16)
              ? "full"
              : (cls.capacity ?? 16) - (cls.booked ?? 0) <= 3
              ? "limited"
              : "active",
        }))
      );
    }

    const savedBookings = JSON.parse(localStorage.getItem("fitsphere_bookings") || "[]");
    setUpcomingCount(savedBookings.length);
  }, []);

  const role = (user?.role || "member").toLowerCase();

  // 1. ADMIN OVERVIEW
  if (role === "admin") {
    return (
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Admin Overview</h1>
            <p className="text-sm text-slate-500">
              Club-wide revenue, active memberships, and studio capacity snapshot.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/classes">
              <Button>Manage Classes</Button>
            </Link>
            <Link href="/dashboard/plans">
              <Button variant="secondary">Edit Plans</Button>
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card title="Monthly Revenue" subtitle="December 2026">
            <p className="text-2xl font-black text-orange-600">342,500 ETB</p>
          </Card>
          <Card title="Active Members" subtitle="142 active • 6 expired">
            <p className="text-2xl font-black text-slate-900">148 Total</p>
          </Card>
          <Card title="Weekly Classes" subtitle="Across 3 training zones">
            <p className="text-2xl font-black text-slate-900">{trainerSchedule.length} Active</p>
          </Card>
          <Card title="Avg. Class Fill Rate" subtitle="Last 7 days">
            <p className="text-2xl font-black text-emerald-600">84%</p>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Card title="Members by Package" subtitle="Current active distribution">
              <div className="space-y-4 text-sm">
                <div>
                  <div className="mb-1 flex justify-between font-semibold">
                    <span>Pro Athlete (2,400 ETB)</span>
                    <span>78 members</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 w-[55%] rounded-full bg-orange-600" />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-semibold">
                    <span>Basic Monthly (1,500 ETB)</span>
                    <span>41 members</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 w-[29%] rounded-full bg-slate-800" />
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-semibold">
                    <span>Quarterly Unlimited (6,500 ETB)</span>
                    <span>23 members</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100">
                    <div className="h-2 w-[16%] rounded-full bg-emerald-600" />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-7">
            <Card title="Recent Club Activity" subtitle="Front-desk & trainer updates">
              <div className="space-y-3">
                {RECENT_ACTIVITY.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">{item.text}</p>
                      <p className="text-xs text-slate-400">{item.time}</p>
                    </div>
                    <StatusBadge status={item.type} />
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // 2. TRAINER SCHEDULE VIEW
  if (role === "trainer") {
    const totalAthletes = trainerSchedule.reduce((sum, c) => sum + c.booked, 0);

    return (
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Coaching Schedule</h1>
            <p className="text-sm text-slate-500">
              Welcome back, {user?.name || "Coach Dawit"}. Manage your upcoming sessions and rosters.
            </p>
          </div>
          <Link href="/dashboard/attendance">
            <Button>Open Class Roster</Button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card title="Sessions Assigned" subtitle="Current studio schedule">
            <p className="text-3xl font-black text-orange-600">
              {trainerSchedule.length} Classes
            </p>
          </Card>
          <Card title="Booked Athletes" subtitle="Across active sessions">
            <p className="text-3xl font-black text-slate-900">{totalAthletes} Members</p>
          </Card>
          <Card title="Next Session" subtitle={trainerSchedule[0]?.room || "Studio A"}>
            <p className="text-lg font-extrabold text-slate-900">
              {trainerSchedule[0]?.title || "HIIT Burn"}
            </p>
          </Card>
        </div>

        <Card
          title="Assigned Group Classes"
          subtitle="Includes newly published sessions from Admin"
        >
          <div className="space-y-3">
            {trainerSchedule.map((session) => (
              <div
                key={session.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-base font-bold text-slate-900">{session.title}</h3>
                    <StatusBadge status={session.status} />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {session.day} • {session.room}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-slate-900">
                      {session.booked} / {session.capacity}
                    </p>
                    <p className="text-[11px] text-slate-400">Athletes Booked</p>
                  </div>
                  <Link href={`/dashboard/attendance?classId=${session.id}`}>
                    <Button variant="secondary" className="text-xs">
                      Take Attendance
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  // 3. DEFAULT MEMBER OVERVIEW
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back, {user?.name || "Athlete"}
          </h1>
          <p className="text-sm text-slate-500">
            Track your upcoming classes and active membership pass.
          </p>
        </div>
        <Link href="/dashboard/classes">
          <Button>Book a Class</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card
          title="Membership Status"
          subtitle="Pro Athlete Plan"
          action={<StatusBadge status="active" />}
        >
          <p className="text-2xl font-extrabold text-slate-900">18 Days Left</p>
        </Card>
        <Card title="Upcoming Bookings" subtitle="Reserved in My Bookings">
          <p className="text-2xl font-extrabold text-orange-600">
            {upcomingCount} {upcomingCount === 1 ? "Class" : "Classes"}
          </p>
        </Card>
        <Card title="Monthly Visits" subtitle="Check-ins this month">
          <p className="text-2xl font-extrabold text-slate-900">11 Sessions</p>
        </Card>
      </div>
    </div>
  );
}