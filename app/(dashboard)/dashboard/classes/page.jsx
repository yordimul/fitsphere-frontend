"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const INITIAL_CLASSES = [
  {
    id: "cls-1",
    title: "Morning HIIT Burn",
    coach: "Coach Dawit",
    time: "Tomorrow • 07:00 AM",
    capacity: 15,
    booked: 12,
    isBookedByMe: false,
  },
  {
    id: "cls-2",
    title: "Strength & Conditioning",
    coach: "Coach Selam",
    time: "Tomorrow • 05:30 PM",
    capacity: 12,
    booked: 12,
    isBookedByMe: false,
  },
  {
    id: "cls-3",
    title: "Core & Mobility Flow",
    coach: "Coach Hana",
    time: "Thursday • 06:00 PM",
    capacity: 20,
    booked: 9,
    isBookedByMe: true,
  },
];

export default function BookClassesPage() {
  const [classes, setClasses] = useState(INITIAL_CLASSES);
  // Toggle this in testing to verify FitSphere's expired-membership block rule
  const [isMembershipExpired, setIsMembershipExpired] = useState(false);

  const handleToggleBooking = (classId) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        if (cls.isBookedByMe) {
          // Cancelled status re-enables availability
          return { ...cls, isBookedByMe: false, booked: cls.booked - 1 };
        }
        if (cls.booked >= cls.capacity || isMembershipExpired) return cls;
        return { ...cls, isBookedByMe: true, booked: cls.booked + 1 };
      })
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Group Fitness Classes</h1>
          <p className="text-sm text-slate-500">
            Reserve your spot or cancel anytime to release availability.
          </p>
        </div>

        {/* Quick Dev Toggle to Test Expired Membership Rule */}
        <Button
          variant="secondary"
          onClick={() => setIsMembershipExpired(!isMembershipExpired)}
        >
          {isMembershipExpired ? "Simulate Active Plan" : "Simulate Expired Plan"}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {classes.map((cls) => {
          const spotsLeft = cls.capacity - cls.booked;
          const isFull = spotsLeft <= 0;

          let badgeStatus = "active";
          if (cls.isBookedByMe) badgeStatus = "confirmed";
          else if (isFull) badgeStatus = "full";
          else if (spotsLeft <= 3) badgeStatus = "limited";

          let buttonLabel = "Book Class";
          let isDisabled = false;

          if (cls.isBookedByMe) {
            buttonLabel = "Cancel Booking";
          } else if (isMembershipExpired) {
            buttonLabel = "Renew Membership to Book";
            isDisabled = true;
          } else if (isFull) {
            buttonLabel = "Class Full";
            isDisabled = true;
          }

          return (
            <Card
              key={cls.id}
              title={cls.title}
              subtitle={`${cls.coach} • ${cls.time}`}
              action={<StatusBadge status={badgeStatus} />}
            >
              <p className="mb-4 text-sm text-slate-600">
                Capacity: <span className="font-semibold">{cls.booked}/{cls.capacity}</span>{" "}
                ({spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left)
              </p>

              <Button
                variant={cls.isBookedByMe ? "secondary" : "primary"}
                disabled={isDisabled}
                onClick={() => handleToggleBooking(cls.id)}
                className="w-full"
              >
                {buttonLabel}
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}