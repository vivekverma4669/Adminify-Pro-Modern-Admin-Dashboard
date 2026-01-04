import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";

export default function DashboardPage() {
    return (
        <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 p-6">
                <Topbar />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                    <StatCard title="Users" value="1,245" />
                    <StatCard title="Revenue" value="₹52,300" />
                    <StatCard title="Orders" value="312" />
                </div>

                <div className="mt-8">
                    <DataTable />
                </div>
            </main>
        </div>
    );
}
