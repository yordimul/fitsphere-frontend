import Card from "@/components/ui/Card";
import StatusBadge from "@/components/ui/StatusBadge";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Member Dashboard</h1>
      <Card
        title="Membership Status"
        subtitle="Pro Monthly Plan • Valid until Jan 15, 2027"
        action={<StatusBadge status="active" />}
      >
        <p className="text-sm text-slate-600">
          You can book upcoming group classes and check in at reception.
        </p>
      </Card>
    </div>
  );
}