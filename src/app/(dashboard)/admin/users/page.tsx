"use client";

import { useRouter } from "next/navigation";
import { Users } from "lucide-react";
import { UserTable, UserRow } from "@/components/admin/user-table";

const mockUsers: UserRow[] = [
  { id: "u1", name: "Alice Chen", email: "alice@startup.io", plan: "pro", agentsCount: 7, joinedAt: "2025-08-15", status: "active" },
  { id: "u2", name: "Bob Martinez", email: "bob@dev.co", plan: "starter", agentsCount: 2, joinedAt: "2025-10-02", status: "active" },
  { id: "u3", name: "Carol Kim", email: "carol@enterprise.com", plan: "enterprise", agentsCount: 24, joinedAt: "2025-06-20", status: "active" },
  { id: "u4", name: "Dan Wilson", email: "dan@freelance.dev", plan: "free", agentsCount: 1, joinedAt: "2025-12-01", status: "churned" },
  { id: "u5", name: "Eva Singh", email: "eva@team.co", plan: "team", agentsCount: 12, joinedAt: "2025-09-10", status: "active" },
  { id: "u6", name: "Frank Lee", email: "frank@example.com", plan: "starter", agentsCount: 3, joinedAt: "2026-01-05", status: "suspended" },
  { id: "u7", name: "Grace Park", email: "grace@agency.io", plan: "pro", agentsCount: 9, joinedAt: "2025-11-18", status: "active" },
  { id: "u8", name: "Hiro Tanaka", email: "hiro@saas.jp", plan: "team", agentsCount: 15, joinedAt: "2025-07-30", status: "active" },
];

export default function AdminUsersPage() {
  const router = useRouter();

  const handleAction = (action: string, userId: string) => {
    if (action === "view") {
      router.push(`/admin/users/${userId}`);
    } else {
      // TODO: wire up modals for changePlan, suspend, delete
      console.log(`Action: ${action} on user ${userId}`);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3">
        <Users className="w-6 h-6 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-white">User Management</h1>
          <p className="text-sm text-zinc-400">{mockUsers.length} total users</p>
        </div>
      </div>
      <UserTable users={mockUsers} onAction={handleAction} />
    </div>
  );
}
