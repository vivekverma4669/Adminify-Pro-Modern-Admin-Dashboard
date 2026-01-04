import { users } from "@/lib/data";

export default function DataTable() {
    return (
        <div className="bg-white rounded-xl shadow p-6">
            <h3 className="font-semibold mb-4">Users</h3>

            <table className="w-full text-sm">
                <thead>
                    <tr className="text-left border-b">
                        <th className="pb-2">Name</th>
                        <th>Email</th>
                        <th>Role</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((u) => (
                        <tr key={u.id} className="border-b last:border-none">
                            <td className="py-2">{u.name}</td>
                            <td>{u.email}</td>
                            <td>{u.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
