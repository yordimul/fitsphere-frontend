import Sidebar from "@/components/layout/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:flex-row">
      <Sidebar role="member" userName="Yordanos M." />
      <main className="flex-1 p-6 lg:p-8">{children}</main>
    </div>
  );
}