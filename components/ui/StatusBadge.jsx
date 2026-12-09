const STATUS_CONFIG = {
  active: {
    label: "Active",
    classes: "bg-green-100 text-green-700 border-green-200",
  },
  confirmed: {
    label: "Confirmed",
    classes: "bg-green-100 text-green-700 border-green-200",
  },
  expiring: {
    label: "Expiring Soon",
    classes: "bg-amber-100 text-amber-700 border-amber-200",
  },
  limited: {
    label: "Limited Spots",
    classes: "bg-amber-100 text-amber-700 border-amber-200",
  },
  expired: {
    label: "Expired",
    classes: "bg-red-100 text-red-700 border-red-200",
  },
  full: {
    label: "Class Full",
    classes: "bg-red-100 text-red-700 border-red-200",
  },
  cancelled: {
    label: "Cancelled",
    classes: "bg-slate-100 text-slate-600 border-slate-200",
  },
};

export default function StatusBadge({ status }) {
  const key = status?.toLowerCase();
  const config = STATUS_CONFIG[key] || {
    label: status || "Unknown",
    classes: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.classes}`}
    >
      {config.label}
    </span>
  );
}