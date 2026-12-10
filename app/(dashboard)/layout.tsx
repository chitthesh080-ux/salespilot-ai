import AppSidebar from "@/components/layout/AppSidebar";
import TopNavbar from '@/components/layout/TopNavbar';
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
  <div className="flex min-h-screen bg-slate-50">

    <AppSidebar />

    <div className="flex-1">

        <TopNavbar />

        <main className="p-8">

            {children}

        </main>

    </div>

</div>
  );
}