"use client";

import { useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";
import { getUserSession, saveUserSession } from "@/lib/auth";

const AVAILABLE_PLANS = [
  {
    id: "basic",
    name: "Basic Monthly",
    price: "1,500 ETB/mo",
    days: 30,
    perks: ["Full gym floor & cardio zone", "Locker room & shower facilities"],
  },
  {
    id: "pro",
    name: "Pro Athlete",
    price: "2,400 ETB/mo",
    days: 30,
    perks: ["Unlimited group fitness classes", "Full gym floor & sauna", "Priority booking"],
  },
  {
    id: "quarterly",
    name: "Quarterly Unlimited",
    price: "6,500 ETB/3 mo",
    days: 90,
    perks: ["All Pro Athlete perks", "2 personal trainer sessions", "1 monthly guest pass"],
  },
];

export default function MembershipPage() {
  const [user, setUser] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState("pro");
  const [status, setStatus] = useState("active");
  const [daysLeft, setDaysLeft] = useState(18);
  const [banner, setBanner] = useState("");

  useEffect(() => {
    const session = getUserSession();
    if (session) {
      setUser(session);
      if (session.plan) setSelectedPlanId(session.plan);
    }
  }, []);

  const currentPlan =
    AVAILABLE_PLANS.find((p) => p.id === selectedPlanId) || AVAILABLE_PLANS[1];

  const handleRenewOrSwitch = (plan) => {
    setSelectedPlanId(plan.id);
    setStatus("active");
    setDaysLeft((prev) => (plan.id === selectedPlanId ? prev + plan.days : plan.days));
    setBanner(`Membership updated to ${plan.name}. Your digital pass is active.`);

    if (user) {
      saveUserSession({ ...user, plan: plan.id });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Membership</h1>
        <p className="text-sm text-slate-500">
          Manage your active gym pass, check remaining days, or switch plans.
        </p>
      </div>

      {banner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {banner}
        </div>
      )}

      {/* Active Pass Overview */}
      <Card
        title={currentPlan.name}
        subtitle={`Member: ${user?.name || "FitSphere Member"} • ${currentPlan.price}`}
        action={<StatusBadge status={status} />}
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Remaining Validity</p>
            <p className="mt-1 text-2xl font-extrabold text-slate-900">{daysLeft} Days</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Check-In Access</p>
            <p className="mt-1 text-base font-bold text-orange-600">5:00 AM – 10:00 PM</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs font-medium text-slate-500">Member ID</p>
            <p className="mt-1 font-mono text-base font-bold text-slate-900">FS-2026-084</p>
          </div>
        </div>
      </Card>

      {/* Switch or Extend Plan */}
      <div>
        <h2 className="mb-3 text-lg font-bold text-slate-900">Renew or Upgrade Plan</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {AVAILABLE_PLANS.map((plan) => {
            const isCurrent = plan.id === selectedPlanId;
            return (
              <Card
                key={plan.id}
                title={plan.name}
                subtitle={plan.price}
                action={isCurrent ? <StatusBadge status="active" /> : null}
              >
                <ul className="mb-5 space-y-2 text-sm text-slate-600">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <span className="font-bold text-orange-600">✓</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={isCurrent ? "primary" : "secondary"}
                  className="w-full"
                  onClick={() => handleRenewOrSwitch(plan)}
                >
                  {isCurrent ? `Extend +${plan.days} Days` : `Switch to ${plan.name}`}
                </Button>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}