"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";
import Button from "@/components/ui/Button";

const INITIAL_PLANS = [
  {
    id: "basic",
    name: "Basic Monthly",
    price: 1500,
    days: 30,
    active: true,
    perks: ["Unlimited gym floor & cardio zone", "Locker room & showers"],
  },
  {
    id: "pro",
    name: "Pro Athlete",
    price: 2400,
    days: 30,
    active: true,
    perks: ["Unlimited group classes", "Full gym floor & sauna", "Priority booking"],
  },
  {
    id: "quarterly",
    name: "Quarterly Unlimited",
    price: 6500,
    days: 90,
    active: true,
    perks: ["All Pro Athlete perks", "2 private trainer sessions", "1 monthly guest pass"],
  },
];

export default function AdminMembershipPlansPage() {
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [days, setDays] = useState(30);
  const [perkText, setPerkText] = useState("");
  const [banner, setBanner] = useState("");

  const handleCreatePlan = (e) => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    const newPlan = {
      id: `plan-${Date.now()}`,
      name: name.trim(),
      price: Number(price),
      days: Number(days) || 30,
      active: true,
      perks: perkText.trim()
        ? perkText.split(",").map((p) => p.trim())
        : ["Full gym floor access", "Digital check-in pass"],
    };

    setPlans((prev) => [...prev, newPlan]);
    setName("");
    setPrice("");
    setPerkText("");
    setBanner(`Created new membership tier: ${newPlan.name} (${newPlan.price} ETB).`);
  };

  const togglePlanStatus = (id) => {
    setPlans((prev) =>
      prev.map((p) => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Membership Plans</h1>
        <p className="text-sm text-slate-500">
          Configure club subscription packages, ETB pricing, and validity periods.
        </p>
      </div>

      {banner && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {banner}
        </div>
      )}

      {/* Existing Packages Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.id}
            title={plan.name}
            subtitle={`${plan.price.toLocaleString()} ETB / ${plan.days} days`}
            action={<StatusBadge status={plan.active ? "active" : "expired"} />}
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
              variant="secondary"
              className="w-full text-xs"
              onClick={() => togglePlanStatus(plan.id)}
            >
              {plan.active ? "Pause Package" : "Activate Package"}
            </Button>
          </Card>
        ))}
      </div>

      {/* Add New Package Form */}
      <Card title="Create New Membership Package" subtitle="Add a custom tier for seasonal promos or corporate rates">
        <form onSubmit={handleCreatePlan} className="grid gap-4 sm:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Package Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Student Pass"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Price (ETB) *
            </label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="1200"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Duration (Days)
            </label>
            <input
              type="number"
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>

          <div className="flex items-end">
            <Button type="submit" className="w-full">
              Add Package
            </Button>
          </div>

          <div className="sm:col-span-4">
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Included Perks (comma-separated)
            </label>
            <input
              type="text"
              value={perkText}
              onChange={(e) => setPerkText(e.target.value)}
              placeholder="Off-peak gym floor access, Locker room, 1 free assessment"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>
        </form>
      </Card>
    </div>
  );
}