"use client";

import { useEffect, useState } from "react";
import api from "@/services/api";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, formatDate } from "@/lib/format";
import { CreditCard, CheckCircle2, Clock, AlertCircle } from "lucide-react";

export default function StudentPaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(false);
  const [banner, setBanner] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadPayments = async () => {
    try {
      const res = await api.get("/api/payments/my");
      setPayments(res.data.data || []);
    } catch {
      // handled by empty/error state
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const sessionId = sp.get("session_id");
    if (sessionId) {
      setVerifying(true);
      api
        .post("/api/payments/verify", { sessionId })
        .then(() => {
          setBanner({
            type: "success",
            text: "Payment verified on the server! Your enrollment is now active.",
          });
          window.history.replaceState({}, "", "/student/payments");
        })
        .catch((err) => {
          setBanner({
            type: "error",
            text: err.response?.data?.message || "Could not verify payment session.",
          });
        })
        .finally(() => {
          setVerifying(false);
          loadPayments();
        });
    } else {
      loadPayments();
    }
  }, []);

  const handlePayNow = async (courseId: string) => {
    try {
      const res = await api.post("/api/payments/create", { courseId });
      if (res.data?.data?.url) {
        window.location.href = res.data.data.url;
      }
    } catch (err: any) {
      setBanner({
        type: "error",
        text: err.response?.data?.message || "Unable to launch Stripe Checkout.",
      });
    }
  };

  const paidPayments = payments.filter((p) => p.paymentStatus === "PAID");
  const totalSpent = paidPayments.reduce((sum, p) => sum + Number(p.amount), 0);

  return (
    <DashboardShell
      role="STUDENT"
      title="Payment History"
      subtitle="Receipts, Stripe checkout verifications, and transaction records."
    >
      {verifying && (
        <div className="editorial-card flex items-center gap-2 border-primary/30 bg-primary/5 p-4 text-sm text-primary">
          <Clock className="h-4 w-4 animate-spin" />
          <span>Verifying your Stripe payment with the server...</span>
        </div>
      )}

      {banner && (
        <div
          className={`flex items-center gap-2 rounded-xl border p-4 text-sm ${
            banner.type === "success"
              ? "border-primary/30 bg-primary/10 text-primary"
              : "border-destructive/30 bg-destructive/10 text-destructive"
          }`}
        >
          {banner.type === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" />
          )}
          <span>{banner.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="editorial-card p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Transactions
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">{payments.length}</p>
        </div>
        <div className="editorial-card p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Completed
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-primary">
            {paidPayments.length}
          </p>
        </div>
        <div className="editorial-card p-5">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Total Paid
          </p>
          <p className="mt-2 font-mono text-2xl font-bold tabular-nums">
            {formatPrice(totalSpent)}
          </p>
        </div>
      </div>

      <div className="editorial-card overflow-hidden">
        <div className="border-b border-border px-5 py-4">
          <h2 className="text-base font-bold">All Transactions</h2>
        </div>

        {loading ? (
          <div className="p-8 text-center text-sm text-muted-foreground">Loading payments...</div>
        ) : payments.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <CreditCard className="h-8 w-8 text-muted-foreground/60" />
            <p className="mt-3 text-sm font-semibold">No payments recorded yet</p>
            <p className="mt-1 text-xs text-muted-foreground">
              When you enroll in a course, your Stripe transaction history will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-5 py-3">Course</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Gateway</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {payments.map((p) => (
                  <tr key={p.id} className="hover:bg-secondary/25">
                    <td className="px-5 py-3.5 font-medium text-foreground">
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
                    <td className="px-5 py-3.5 text-right">
                      {p.paymentStatus === "PENDING" && p.courseId ? (
                        <Button size="sm" variant="outline" onClick={() => handlePayNow(p.courseId)}>
                          Pay Now
                        </Button>
                      ) : (
                        <span className="font-mono text-xs text-muted-foreground">Verified</span>
                      )}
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
