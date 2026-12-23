"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/format";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/payments")
      .then((res) => setPayments(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const paid = payments.filter((p) => p.paymentStatus === "PAID");
  const totalRevenue = paid.reduce((sum, p) => sum + Number(p.amount), 0);

  return (
    <DashboardShell
      role="ADMIN"
      title="Payment Ledger"
      subtitle="All student checkout transactions and Stripe verification statuses."
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="editorial-card p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Total Transactions
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">{payments.length}</p>
        </div>
        <div className="editorial-card p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Verified Paid
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-primary">
            {paid.length}
          </p>
        </div>
        <div className="editorial-card p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Gross Revenue
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">
            {formatPrice(totalRevenue)}
          </p>
        </div>
      </div>

      <div className="editorial-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading ledger...</div>
        ) : payments.length === 0 ? (
          <div className="p-12 text-center text-sm text-muted-foreground">No payments found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Gateway</th>
                  <th className="px-5 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-secondary/25">
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-foreground">{p.student?.name || "Student"}</p>
                      <p className="font-mono text-xs text-muted-foreground">{p.student?.email}</p>
                    </td>
                    <td className="px-5 py-3.5 text-muted-foreground">
                      {p.course?.title || "Course"}
                    </td>
                    <td className="px-5 py-3.5 font-mono font-semibold tabular-nums">
                      {formatPrice(p.amount)}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge
                        variant={
                          p.paymentStatus === "PAID"
                            ? "default"
                            : p.paymentStatus === "FAILED"
                              ? "destructive"
                              : "outline"
                        }
                      >
                        {p.paymentStatus}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs uppercase text-muted-foreground">
                      {p.gateway}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-muted-foreground">
                      {formatDate(p.createdAt)}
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
