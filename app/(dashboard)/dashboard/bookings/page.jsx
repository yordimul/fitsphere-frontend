"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

export default function MemberBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [banner, setBanner] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("fitsphere_bookings") || "[]");
    setBookings(saved);
  }, []);

  const handleCancelBooking = (booking) => {
    const updatedBookings = bookings.filter((b) => b.id !== booking.id);
    setBookings(updatedBookings);
    localStorage.setItem("fitsphere_bookings", JSON.stringify(updatedBookings));

    const savedClasses = JSON.parse(localStorage.getItem("fitsphere_classes") || "[]");
    if (savedClasses.length > 0) {
      const updatedClasses = savedClasses.map((cls) =>
        cls.id === booking.classId
          ? { ...cls, booked: Math.max(0, (cls.booked || 1) - 1) }
          : cls
      );
      localStorage.setItem("fitsphere_classes", JSON.stringify(updatedClasses));
    }

    setBanner(`Canceled your spot for ${booking.title}.`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Bookings</h1>
          <p className="text-sm text-slate-500">
            Review your reserved group classes or free up a spot if plans change.
          </p>
        </div>
        <Link href="/dashboard/classes">
          <Button>Browse More Classes</Button>
        </Link>
      </div>

      {banner && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
          {banner}
        </div>
      )}

      {bookings.length === 0 ? (
        <Card
          title="No Upcoming Bookings Yet"
          subtitle="Head over to Book Classes to reserve your next session"
        >
          <Link href="/dashboard/classes">
            <Button>Book a Class</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {bookings.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              subtitle={`${item.coach} • ${item.time}`}
              action={<StatusBadge status="active" />}
            >
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-500">
                  Location: <strong className="text-slate-800">{item.room}</strong>
                </p>
                <Button
                  variant="secondary"
                  className="text-xs"
                  onClick={() => handleCancelBooking(item)}
                >
                  Cancel Booking
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}