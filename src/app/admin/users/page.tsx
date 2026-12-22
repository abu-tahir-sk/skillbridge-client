"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Edit2, Trash2, ShieldAlert, UserPlus } from "lucide-react";

type Role = "STUDENT" | "INSTRUCTOR" | "ADMIN";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "">("");

  useEffect(() => {
    loadUsers();
  }, [search, roleFilter]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (search) params.search = search;
      if (roleFilter) params.role = roleFilter;
      const res = await api.get("/api/admin/users", { params });
      setUsers(res.data.data);
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleChangeRole = async (id: string, role: Role) => {
    try {
      await api.patch(`/api/admin/users/${id}/role`, { role });
      loadUsers();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to change role");
    }
  };

  const handleBlock = async (id: string, isBlocked: boolean) => {
    try {
      await api.patch(`/api/admin/users/${id}/block`, { isBlocked });
      loadUsers();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to update user status");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/api/admin/users/${id}`);
      loadUsers();
    } catch (err: any) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading)
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-2 animate-pulse">
          <div className="w-64 h-6 rounded bg-muted" />
        </div>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">All Users</h1>
          <p className="text-muted-foreground">Manage platform users</p>
        </div>
        <Button asChild>
          <a href="/register?role=INSTRUCTOR">
            <UserPlus className="mr-2 h-4 w-4" /> Add Instructor
          </a>
        </Button>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <div className="relative flex-1 md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            className="pl-10"
            onKeyDown={(e) => e.key === "Enter" && loadUsers()}
          />
        </div>
        <div className="flex gap-2">
          <Badge
            variant={!roleFilter ? "secondary" : "outline"}
            onClick={() => setRoleFilter("")}
            className="cursor-pointer"
          >
            All Roles
          </Badge>
          {["STUDENT", "INSTRUCTOR", "ADMIN"].map((r) => (
            <Badge
              key={r}
              variant={roleFilter === r ? "secondary" : "outline"}
              onClick={() => setRoleFilter(r as Role)}
              className="cursor-pointer capitalize"
            >
              {r}
            </Badge>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>User List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-input text-sm text-muted-foreground">
                  <th className="pb-3">User</th>
                  <th className="pb-3">Role</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Joined</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-input">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted-foreground py-8">
                      No users found.
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u.id} className="hover:bg-accent transition">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs">
                            {u.name?.charAt(0) || "U"}
                          </div>
                          <div>
                            <p className="font-medium">{u.name}</p>
                            <p className="text-xs text-muted-foreground">{u.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3">
                        <Badge variant={u.role === "ADMIN" ? "destructive" : "secondary"}>
                          {u.role}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={u.isBlocked ? "destructive" : "secondary"}
                          onClick={() => handleBlock(u.id, !u.isBlocked)}
                          className="cursor-pointer"
                        >
                          {u.isBlocked ? "Blocked" : "Active"}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm text-muted-foreground">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-3 text-right">
                        {u.role !== "ADMIN" && (
                          <Button size="sm" onClick={() => handleBlock(u.id, !u.isBlocked)} variant="outline">
                            {u.isBlocked ? "Unblock" : "Block"}
                          </Button>
                        )}
                        <select
                          value={u.role}
                          onChange={(e) => handleChangeRole(u.id, e.target.value as Role)}
                          className="text-xs border border-input rounded p-1 bg-background"
                        >
                          <option value="STUDENT">Student</option>
                          <option value="INSTRUCTOR">Instructor</option>
                          <option value="ADMIN">Admin</option>
                        </select>
                        {u.role !== "ADMIN" && (
                          <Button
                            size="sm"
                            onClick={() => handleDelete(u.id)}
                            variant="destructive"
                            className="ml-2 p-1.5"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
