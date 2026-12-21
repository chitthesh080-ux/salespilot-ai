import AppSidebar from "@/components/layout/AppSidebar";
import TopNavbar from '@/components/layout/TopNavbar';
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden lg:block">
        <AppSidebar />
      </div>

      <div className="min-w-0 flex-1">
        <TopNavbar />

        <main className="w-full px-4 py-5 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}