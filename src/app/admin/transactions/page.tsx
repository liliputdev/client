
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";
import {
  ArrowLeft,
  ArrowUpRight,
  CreditCard,
  Search,
  RefreshCw,
  Receipt,
  CalendarDays,
  UserRound,
  Scissors,
  Loader2,
  AlertCircle,
} from "lucide-react";

type Customer = {
  id: string;
  name?: string;
  email?: string;
} | null;

type Service = {
  _id: string;
  name: string;
  category?: string;
  price?: number;
  duration?: number;
} | null;

type Appointment = {
  _id: string;
  appointmentDate?: string;
  timeSlot?: string;
  serviceId?: Service;
} | null;

type Transaction = {
  _id: string;
  appointmentId?: Appointment;
  customerId: string;
  customer?: Customer;
  stripeSessionId: string;
  paymentIntentId?: string | null;
  amount: number;
  currency: string;
  status: "pending" | "succeeded" | "failed";
  createdAt: string;
};

type StatusFilter = "all" | "pending" | "succeeded" | "failed";

const formatMoney = (amount: number, currency = "bdt") => {
  return new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: currency.toUpperCase(),
    maximumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (date?: string) => {
  if (!date) return "N/A";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "N/A";

  return parsed.toLocaleString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getStatusLabel = (status: Transaction["status"]) => {
  if (status === "succeeded") return "Paid";
  if (status === "failed") return "Failed";
  return "Pending";
};

const getStatusStyle = (status: Transaction["status"]) => {
  if (status === "succeeded") {
    return "bg-green-50 text-green-700 border-green-200";
  }

  if (status === "failed") {
    return "bg-red-50 text-red-700 border-red-200";
  }

  return "bg-amber-50 text-amber-700 border-amber-200";
};

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selected, setSelected] = useState<Transaction | null>(null);

  const fetchTransactions = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError("");

      const response = await api.get("/api/transactions");

      if (!response.data?.success) {
        throw new Error(
          response.data?.message || "Could not load transactions"
        );
      }

      setTransactions(response.data.transactions || []);
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load transactions"
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    void fetchTransactions();
  }, []);

  const filteredTransactions = useMemo(() => {
    const query = search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const customerName = transaction.customer?.name || "";
      const customerEmail = transaction.customer?.email || "";
      const serviceName =
        transaction.appointmentId?.serviceId?.name || "";
      const sessionId = transaction.stripeSessionId || "";

      const matchesSearch =
        !query ||
        customerName.toLowerCase().includes(query) ||
        customerEmail.toLowerCase().includes(query) ||
        serviceName.toLowerCase().includes(query) ||
        sessionId.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "all" ||
        transaction.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [transactions, search, statusFilter]);

  const successfulTransactions = transactions.filter(
    (transaction) => transaction.status === "succeeded"
  );

  const totalRevenue = successfulTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  const pendingCount = transactions.filter(
    (transaction) => transaction.status === "pending"
  ).length;

  const failedCount = transactions.filter(
    (transaction) => transaction.status === "failed"
  ).length;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              href="/admin"
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#2563EB]"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Transactions
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Review payment records and Stripe transaction details.
            </p>
          </div>

          <button
            onClick={() => void fetchTransactions(true)}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Unable to load transactions</p>
              <p className="mt-1">{error}</p>
              <button
                onClick={() => void fetchTransactions()}
                className="mt-2 font-semibold underline"
              >
                Try again
              </button>
            </div>
          </div>
        )}

        <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Transactions"
            value={transactions.length.toString()}
            icon={<Receipt size={20} />}
            color="blue"
          />
          <StatCard
            title="Successful Payments"
            value={successfulTransactions.length.toString()}
            icon={<CreditCard size={20} />}
            color="green"
          />
          <StatCard
            title="Pending Payments"
            value={pendingCount.toString()}
            icon={<CalendarDays size={20} />}
            color="amber"
          />
          <StatCard
            title="Failed Payments"
            value={failedCount.toString()}
            icon={<AlertCircle size={20} />}
            color="red"
          />
        </div>

        <div className="mb-7 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-sm font-medium text-gray-500">
            Total Successful Revenue
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900">
            {formatMoney(totalRevenue)}
          </p>
          <p className="mt-1 text-xs text-gray-400">
            Calculated from successful transactions only
          </p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                All Transactions
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {filteredTransactions.length} records found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search customer, service, ID..."
                  className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100 sm:w-72"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as StatusFilter)
                }
                className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#2563EB]"
              >
                <option value="all">All Statuses</option>
                <option value="succeeded">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-gray-500">
              <Loader2 size={20} className="animate-spin" />
              Loading transactions...
            </div>
          ) : filteredTransactions.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center px-6 text-center">
              <div className="mb-3 rounded-2xl bg-gray-100 p-4 text-gray-500">
                <Receipt size={28} />
              </div>
              <h3 className="font-semibold text-gray-900">
                No transactions found
              </h3>
              <p className="mt-1 max-w-sm text-sm text-gray-500">
                No payment records match your current search or filter.
              </p>
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                    <tr>
                      <th className="px-6 py-4 font-semibold">Customer</th>
                      <th className="px-6 py-4 font-semibold">Service</th>
                      <th className="px-6 py-4 font-semibold">Appointment</th>
                      <th className="px-6 py-4 font-semibold">Amount</th>
                      <th className="px-6 py-4 font-semibold">Status</th>
                      <th className="px-6 py-4 font-semibold">Transaction Date</th>
                      <th className="px-6 py-4 text-right font-semibold">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredTransactions.map((transaction) => {
                      const appointment = transaction.appointmentId;
                      const service = appointment?.serviceId;

                      return (
                        <tr
                          key={transaction._id}
                          className="transition hover:bg-gray-50/70"
                        >
                          <td className="px-6 py-4">
                            <p className="font-semibold text-gray-900">
                              {transaction.customer?.name || "Unknown customer"}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {transaction.customer?.email || transaction.customerId}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-gray-900">
                              {service?.name || "Service unavailable"}
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                              {service?.category || "—"}
                            </p>
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            <p>{appointment?.appointmentDate ? formatDate(appointment.appointmentDate).split(",").slice(0, 2).join(",") : "N/A"}</p>
                            <p className="mt-1 text-xs text-gray-400">
                              {appointment?.timeSlot || "—"}
                            </p>
                          </td>
                          <td className="px-6 py-4 font-semibold text-gray-900">
                            {formatMoney(transaction.amount, transaction.currency)}
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge status={transaction.status} />
                          </td>
                          <td className="px-6 py-4 text-gray-600">
                            {formatDate(transaction.createdAt)}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => setSelected(transaction)}
                              className="inline-flex items-center gap-1 font-semibold text-[#2563EB] transition hover:text-blue-800"
                            >
                              View
                              <ArrowUpRight size={15} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="divide-y divide-gray-100 lg:hidden">
                {filteredTransactions.map((transaction) => {
                  const appointment = transaction.appointmentId;
                  const service = appointment?.serviceId;

                  return (
                    <div key={transaction._id} className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-gray-900">
                            {transaction.customer?.name || "Unknown customer"}
                          </p>
                          <p className="mt-1 truncate text-xs text-gray-500">
                            {transaction.customer?.email || transaction.customerId}
                          </p>
                        </div>
                        <StatusBadge status={transaction.status} />
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-gray-800">
                            {service?.name || "Service unavailable"}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {appointment?.appointmentDate
                              ? formatDate(appointment.appointmentDate).split(",").slice(0, 2).join(",")
                              : "Appointment unavailable"}
                            {appointment?.timeSlot ? ` · ${appointment.timeSlot}` : ""}
                          </p>
                        </div>
                        <p className="shrink-0 font-bold text-gray-900">
                          {formatMoney(transaction.amount, transaction.currency)}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <p className="text-xs text-gray-400">
                          {formatDate(transaction.createdAt)}
                        </p>
                        <button
                          onClick={() => setSelected(transaction)}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB]"
                        >
                          View details
                          <ArrowUpRight size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </main>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="transaction-dialog-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="transaction-dialog-title"
                  className="text-xl font-bold text-gray-900"
                >
                  Transaction Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Payment record information
                </p>
              </div>
              <button
                onClick={() => setSelected(null)}
                aria-label="Close transaction details"
                className="rounded-lg px-2 py-1 text-xl text-gray-400 hover:bg-gray-100 hover:text-gray-700"
              >
                ×
              </button>
            </div>

            <div className="mt-6 rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Transaction Amount</p>
              <p className="mt-1 text-3xl font-bold text-gray-900">
                {formatMoney(selected.amount, selected.currency)}
              </p>
              <div className="mt-3">
                <StatusBadge status={selected.status} />
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <DetailRow
                icon={<UserRound size={17} />}
                label="Customer"
                value={selected.customer?.name || "Unknown customer"}
                extra={selected.customer?.email || selected.customerId}
              />
              <DetailRow
                icon={<Scissors size={17} />}
                label="Service"
                value={
                  selected.appointmentId?.serviceId?.name ||
                  "Service unavailable"
                }
                extra={
                  selected.appointmentId?.serviceId?.category || "—"
                }
              />
              <DetailRow
                icon={<CalendarDays size={17} />}
                label="Appointment Date"
                value={formatDate(
                  selected.appointmentId?.appointmentDate
                )}
                extra={selected.appointmentId?.timeSlot || "—"}
              />
              <DetailRow
                icon={<Receipt size={17} />}
                label="Transaction Date"
                value={formatDate(selected.createdAt)}
              />
            </div>

            <div className="mt-6 border-t border-gray-100 pt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                Stripe References
              </p>
              <p className="break-all text-xs text-gray-600">
                <span className="font-semibold text-gray-800">
                  Checkout Session:
                </span>{" "}
                {selected.stripeSessionId}
              </p>
              {selected.paymentIntentId && (
                <p className="mt-2 break-all text-xs text-gray-600">
                  <span className="font-semibold text-gray-800">
                    Payment Intent:
                  </span>{" "}
                  {selected.paymentIntentId}
                </p>
              )}
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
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
  value: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "amber" | "red";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-xl p-2.5 ${colors[color]}`}>{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: Transaction["status"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusStyle(status)}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}

function DetailRow({
  icon,
  label,
  value,
  extra,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  extra?: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="mt-0.5 text-gray-400">{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-semibold text-gray-900">
          {value}
        </p>
        {extra && (
          <p className="mt-1 break-words text-xs text-gray-500">{extra}</p>
        )}
      </div>
    </div>
  );
}
