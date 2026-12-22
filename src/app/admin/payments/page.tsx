"use client";

"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatDate } from "@/lib/format";
import { CreditCard, Users, Clock } from "lucide-react";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/api/payments")
      .then((res) => setPayments(res.data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const total = payments
    .filter((p) => p.paymentStatus === "PAID")
    .reduce((sum, p) => sum + Number(p.amount), 0);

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
      <div className="mb-6">
        <h1 className="text-2xl font-bold">All Payments</h1>
        <p className="text-muted-foreground">Platform payment records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Transactions" value={payments.length} icon={<CreditCard />} color="bg-indigo-50 text-indigo-600" />
        <StatCard title="Successful" value={payments.filter((p) => p.paymentStatus === "PAID").length} icon={<Users />} color="bg-emerald-50 text-emerald-600" />
        <StatCard title="Total Revenue" value={formatPrice(total)} icon={<Clock />} color="bg-amber-50 text-amber-600" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Transactions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-input text-sm text-muted-foreground">
                  <th className="pb-3">Student</th>
                  <th className="pb-3">Course</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Gateway</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-input">
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted-foreground py-8">
                      No payments found.
                    </td>
                  </tr>
                ) : (
                  payments.map((p) => (
                    <tr key={p.id} className="hover:bg-accent transition">
                      <td className="py-3">
                        <p className="font-medium">{p.student?.name || "Unknown"}</p>
                        <p className="text-xs text-muted-foreground">{p.student?.email}</p>
                      </td>
                      <td className="py-3">{p.course?.title || "Unknown Course"}</td>
                      <td className="py-3 font-medium">{formatPrice(p.amount)}</td>
                      <td className="py-3">
                        <Badge
                          variant={
                            p.paymentStatus === "PAID"
                              ? "secondary"
                              : p.paymentStatus === "FAILED"
                                ? "destructive"
                                : "outline"
                          }
                        >
                          {p.paymentStatus}
                        </Badge>
                      </td>
                      <td className="py-3 text-sm text-muted-foreground">{p.gateway}</td>
                      <td className="py-3 text-sm text-muted-foreground">
                        {formatDate(p.createdAt)}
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

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className={`p-2 rounded-lg ${color}`}>{icon}</div>
      </div>
    </Card>
  );
}
