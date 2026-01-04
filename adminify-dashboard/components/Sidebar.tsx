export default function Sidebar() {
    return (
        <aside className="w-64 bg-white shadow hidden md:block">
            <div className="p-6 font-bold text-xl">AdminPanel</div>

            <nav className="px-4 space-y-2">
                <div className="p-3 rounded bg-gray-100">Dashboard</div>
                <div className="p-3 rounded hover:bg-gray-100 cursor-pointer">
                    Users
                </div>
                <div className="p-3 rounded hover:bg-gray-100 cursor-pointer">
                    Orders
                </div>
            </nav>
        </aside>
    );
}
