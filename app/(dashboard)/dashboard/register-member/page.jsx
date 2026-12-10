"use client";

import { useState } from "react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";

const PLANS = [
  { id: "Basic Monthly", label: "Basic Monthly", price: "1,500 ETB", days: 30 },
  { id: "Pro Athlete", label: "Pro Athlete", price: "2,400 ETB", days: 30 },
  { id: "Quarterly Unlimited", label: "Quarterly Unlimited", price: "6,500 ETB", days: 90 },
];

export default function RegisterWalkInMemberPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("Pro Athlete");
  const [paymentMethod, setPaymentMethod] = useState("Telebirr");
  const [createdMember, setCreatedMember] = useState(null);
  const [error, setError] = useState("");

  const activePlanObj = PLANS.find((p) => p.id === selectedPlan) || PLANS[1];

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !phone.trim()) {
      setError("Please enter the customer's full name and phone number.");
      return;
    }

    const existing = JSON.parse(localStorage.getItem("fitsphere_members") || "[]");
    const nextNumber = 105 + existing.length;

    const newMember = {
      id: `M-${nextNumber}`,
      name: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || "walkin@fitsphere.et",
      plan: activePlanObj.id,
      status: "active",
      expiresIn: `${activePlanObj.days} days left`,
      paymentMethod,
    };

    localStorage.setItem("fitsphere_members", JSON.stringify([newMember, ...existing]));
    setCreatedMember(newMember);
    setFullName("");
    setPhone("");
    setEmail("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Register Walk-In Member</h1>
        <p className="text-sm text-slate-500">
          Create a new member pass at the front desk and activate immediate floor access.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Registration Form */}
        <div className="lg:col-span-7">
          <Card title="Customer Details" subtitle="Fill in customer info and initial package">
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Meron Girma"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 91 000 0000"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="meron@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Membership Package
                </label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {PLANS.map((plan) => (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setSelectedPlan(plan.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        selectedPlan === plan.id
                          ? "border-orange-600 bg-orange-50"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <p className="text-xs font-bold text-slate-900">{plan.label}</p>
                      <p className="mt-1 text-sm font-extrabold text-orange-600">
                        {plan.price}
                      </p>
                      <p className="text-[11px] text-slate-500">{plan.days} days</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {["Telebirr", "Cash", "Card / POS"].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`rounded-lg border py-2 text-xs font-bold transition ${
                        paymentMethod === method
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full py-2.5">
                Complete Registration & Activate Pass
              </Button>
            </form>
          </Card>
        </div>

        {/* Right: Issued Pass Preview / Receipt */}
        <div className="lg:col-span-5">
          {createdMember ? (
            <Card
              title="New Member Pass Issued"
              subtitle={`ID: ${createdMember.id}`}
              action={<StatusBadge status="active" />}
            >
              <div className="space-y-3 text-sm">
                <div className="rounded-xl bg-slate-50 p-4 space-y-1.5">
                  <p className="text-base font-extrabold text-slate-900">
                    {createdMember.name}
                  </p>
                  <p className="text-xs text-slate-500">{createdMember.phone}</p>
                  <p className="text-xs font-semibold text-orange-600">
                    {createdMember.plan} • {createdMember.expiresIn}
                  </p>
                  <p className="text-xs text-slate-500">
                    Paid via {createdMember.paymentMethod}
                  </p>
                </div>

                <div className="flex gap-2 pt-2">
                  <Link href="/dashboard/checkin" className="flex-1">
                    <Button className="w-full text-xs">Check In Now</Button>
                  </Link>
                  <Link href="/dashboard/members" className="flex-1">
                    <Button variant="secondary" className="w-full text-xs">
                      View Directory
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ) : (
            <Card
              title="Front-Desk Registration Guide"
              subtitle="Instant walk-in onboarding"
            >
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>1. Enter the customer’s name and phone number.</li>
                <li>2. Select their membership package and collect payment.</li>
                <li>3. Submit to generate a Member ID ready for immediate check-in.</li>
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}