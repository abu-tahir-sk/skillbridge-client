"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Trash2, UserPlus, AlertCircle } from "lucide-react";

type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "">("");
  const [error, setError] = useState("");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params: Record<string, string> = {};
      if (search.trim()) params.search = search.trim();
      if (roleFilter) params.role = roleFilter;
      const res = await api.get("/api/admin/users", { params });
      setUsers(res.data.data || []);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  }, [search, roleFilter]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleChangeRole = async (id: string, role: Role) => {
    setError("");
    try {
      await api.patch(`/api/admin/users/${id}/role`, { role });
      loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to change role.");
    }
  };

  const handleBlock = async (id: string, isBlocked: boolean) => {
    setError("");
    try {
      await api.patch(`/api/admin/users/${id}/block`, { isBlocked });
      loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update user status.");
    }
  };

  const handleDelete = async (id: string) => {
    setError("");
    try {
      await api.delete(`/api/admin/users/${id}`);
      setConfirmDeleteId(null);
      loadUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete user.");
    }
  };

  return (
    <DashboardShell
      role="ADMIN"
      title="User Management"
      subtitle="View all registered users, assign roles, and moderate account access."
      action={
        <Button asChild size="sm">
          <Link href="/register?role=INSTRUCTOR">
            <UserPlus className="h-3.5 w-3.5" />
            Add Instructor
          </Link>
        </Button>
      }
    >
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-3.5 text-xs text-destructive">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-card pl-9"
          />
        </div>
        <select
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as Role | "")}
          className="h-10 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground outline-none focus:border-primary"
        >
          <option value="">All Roles</option>
          <option value="STUDENT">Student</option>
          <option value="INSTRUCTOR">Instructor</option>
          <option value="ADMIN">Admin</option>
        </select>
      </div>

      <div className="editorial-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">
            No matching users found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">User</th>
                  <th className="px-5 py-3">Role</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-secondary/25">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-foreground">{u.name}</p>
                      <p className="font-mono text-xs text-muted-foreground">{u.email}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <select
                        aria-label={`Role for ${u.name}`}
                        value={u.role}
                        onChange={(e) => handleChangeRole(u.id, e.target.value as Role)}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs font-medium text-foreground outline-none focus:border-primary"
                      >
                        <option value="STUDENT">STUDENT</option>
                        <option value="INSTRUCTOR">INSTRUCTOR</option>
                        <option value="ADMIN">ADMIN</option>
                      </select>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant={u.isBlocked ? "destructive" : "default"}>
                        {u.isBlocked ? "Blocked" : "Active"}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleBlock(u.id, !u.isBlocked)}
                        >
                          {u.isBlocked ? "Unblock" : "Block"}
                        </Button>

                        {confirmDeleteId === u.id ? (
                          <div className="flex items-center gap-1">
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(u.id)}
                            >
                              Delete
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => setConfirmDeleteId(u.id)}
                            aria-label={`Delete ${u.name}`}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
