import Link from "next/link";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";

const STATS = [
  { value: "4,500+", label: "Sq. Ft. Training Floor" },
  { value: "35+", label: "Weekly Group Classes" },
  { value: "12", label: "Certified Coaches" },
  { value: "5 AM – 10 PM", label: "Daily Open Hours" },
];

const FEATURED_CLASSES = [
  {
    title: "Strength & Iron",
    coach: "Coach Selam",
    time: "Tue / Thu • 05:30 PM",
    intensity: "Heavy Lifting",
    status: "active",
    spots: "6 spots left",
    image: "/will.jpg",
  },
  {
    title: "Partner HIIT Burn",
    coach: "Coach Dawit",
    time: "Mon / Wed / Fri • 07:00 AM",
    intensity: "High Intensity",
    status: "limited",
    spots: "3 spots left",
    image: "/two.jpg",
  },
  {
    title: "Core & Mat Mobility",
    coach: "Coach Hana",
    time: "Saturday • 09:30 AM",
    intensity: "Core & Recovery",
    status: "active",
    spots: "8 spots left",
    image: "/mat.jpg",
  },
];

const PLANS = [
  {
    name: "Basic Monthly",
    price: "1,500",
    period: "ETB / mo",
    tagline: "Essential gym floor & free-weights access.",
    featured: false,
    perks: [
      "Unlimited gym floor & cardio zone",
      "Locker room & hot showers",
      "1 initial body-composition check",
    ],
  },
  {
    name: "Pro Athlete",
    price: "2,400",
    period: "ETB / mo",
    tagline: "Most popular for group class regulars.",
    featured: true,
    perks: [
      "Unlimited group classes (HIIT, Strength, Mat)",
      "Full gym floor & recovery sauna",
      "Priority 7-day advance class booking",
      "Instant digital front-desk check-in",
    ],
  },
  {
    name: "Quarterly Unlimited",
    price: "6,500",
    period: "ETB / 3 mos",
    tagline: "Lock in 90 days of full access & coaching.",
    featured: false,
    perks: [
      "Everything in Pro Athlete",
      "2 private 1-on-1 personal training sessions",
      "1 complimentary guest pass every month",
    ],
  },
];

export default function HomePage() {
  return (
    <div className="bg-slate-950 text-white">
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <img
          src="/gym.jpg"
          alt="Athletes training on the FitSphere gym floor"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />

        <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/40 bg-slate-950/70 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-orange-400 backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              Train With Purpose • FitSphere Club
            </div>

            <h1 className="text-4xl font-black uppercase tracking-tight sm:text-6xl leading-[1.06]">
              Built For Sweat. <br />
              <span className="text-orange-500">Driven By Results.</span>
            </h1>

            <p className="max-w-xl text-base text-slate-200 sm:text-lg">
              Step onto the floor with real coaches, high-energy group sessions, and instant digital check-in. Reserve your spot before class fills up.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/register">
                <Button className="px-7 py-3.5 text-base font-bold shadow-lg shadow-orange-600/30">
                  Join FitSphere Now
                </Button>
              </Link>
              <Link
                href="/login"
                className="rounded-lg border border-white/25 bg-slate-950/60 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition hover:bg-white/15"
              >
                Member & Staff Login
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 rounded-2xl border border-white/10 bg-slate-950/75 p-6 backdrop-blur-md sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-black text-orange-500 sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Live Studio Schedule
            </p>
            <h2 className="mt-1 text-3xl font-black uppercase tracking-tight text-white">
              Signature Group Classes
            </h2>
          </div>
          <Link
            href="/login"
            className="text-sm font-bold text-orange-400 transition hover:text-orange-300"
          >
            Sign in to book your spot →
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {FEATURED_CLASSES.map((cls) => (
            <div
              key={cls.title}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:border-orange-500/60"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={cls.image}
                  alt={cls.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                <span className="absolute left-4 top-4 rounded-md bg-slate-950/85 px-2.5 py-1 text-xs font-bold text-orange-400">
                  {cls.intensity}
                </span>
                <div className="absolute right-4 top-4">
                  <StatusBadge status={cls.status} />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-extrabold text-white">{cls.title}</h3>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  {cls.coach} • {cls.time}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                  <span className="text-xs font-semibold text-orange-400">{cls.spots}</span>
                  <Link href="/login">
                    <Button className="px-4 py-2 text-xs font-bold">Reserve Spot</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-1 bg-slate-950">
            <img
              src="/heavy.jpg"
              alt="High-energy partner workout"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <img
              src="/heavy2.jpg"
              alt="Core and mat mobility zone"
              className="h-full min-h-[280px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center space-y-5 p-8 sm:p-12">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
              Every Zone Covered
            </span>
            <h3 className="text-3xl font-black uppercase tracking-tight">
              Heavy Lifting, Partner Conditioning & Mat Mobility
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              Train solo on our Olympic lifting racks, team up for high-energy conditioning circuits, or wind down in our dedicated core and mobility studio—all tracked under one active membership.
            </p>
            <div>
              <Link href="/register">
                <Button>Claim Free Trial Session</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-800 bg-slate-900/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
              No Hidden Fees
            </p>
            <h2 className="mt-1 text-3xl font-black uppercase tracking-tight">
              Choose Your Membership
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col justify-between rounded-2xl border p-8 ${
                  plan.featured
                    ? "border-orange-500 bg-slate-900 shadow-xl shadow-orange-600/10"
                    : "border-slate-800 bg-slate-950"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-orange-600 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                    Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">{plan.tagline}</p>

                  <div className="my-6 flex items-baseline gap-1">
                    <span className="text-4xl font-black text-white">{plan.price}</span>
                    <span className="text-sm font-semibold text-slate-400">{plan.period}</span>
                  </div>

                  <ul className="space-y-3 border-t border-slate-800 pt-6 text-sm text-slate-300">
                    {plan.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5">
                        <span className="font-bold text-orange-500">✓</span>
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Link href="/register">
                    <Button
                      variant={plan.featured ? "primary" : "secondary"}
                      className="w-full py-3 font-bold"
                    >
                      Join {plan.name}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}