
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  Clock3,
  Scissors,
  UserRound,
  RefreshCw,
  XCircle,
  CheckCircle2,
  CircleDollarSign,
  Loader2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

type Service = {
  name?: string;
  category?: string;
  duration?: number;
  price?: number;
};

type Appointment = {
  _id: string;
  appointmentDate: string;
  timeSlot: string;
  status: "pending" | "confirmed" | "cancelled";
  totalAmount?: number;
  paymentStatus?: string;
  serviceId?: Service | null;
  notes?: string;
};

type Customer = {
  id: string;
  name: string;
  email: string;
};

export default function CustomerDashboard() {
  const router = useRouter();

  const [customer, setCustomer] = useState<Customer | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState<string | null>(null);
  const [paying, setPaying] = useState<string | null>(null);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [profileResponse, appointmentResponse] = await Promise.all([
        api.get("/api/users/me"),
        api.get("/api/appointments/my"),
      ]);

      setCustomer(profileResponse.data.user);
      setAppointments(appointmentResponse.data.appointments || []);
    } catch (err: any) {
      if (err.response?.status === 401) {
        router.replace("/signin");
        return;
      }

      if (err.response?.status === 403) {
        setError("Your account does not have customer dashboard access.");
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to load your dashboard. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleCancel = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancelling(id);
      await api.patch(`/api/appointments/${id}/cancel`);
      await loadDashboard();
    } catch (err: any) {
      alert(
        err.response?.data?.message || "Unable to cancel this appointment."
      );
    } finally {
      setCancelling(null);
    }
  };

  const handlePayment = async (appointmentId: string) => {
  try {
    setPaying(appointmentId);

    const response = await api.post(
      "/api/payments/checkout-session",
      { appointmentId }
    );

    const checkoutUrl = response.data?.checkoutUrl;

    if (
  !checkoutUrl ||
  typeof checkoutUrl !== "string" ||
  !checkoutUrl.startsWith("https://")
) {
  throw new Error("A valid Stripe checkout URL was not returned.");
}

    window.location.assign(checkoutUrl);
  } catch (err: any) {
    alert(
      err.response?.data?.message ||
        err.message ||
        "Unable to start payment. Please try again."
    );

    setPaying(null);
  }
};

  const pendingCount = appointments.filter(
    (item) => item.status === "pending"
  ).length;

  const confirmedCount = appointments.filter(
    (item) => item.status === "confirmed"
  ).length;

  const totalSpent = appointments
    .filter((item) => item.paymentStatus?.toLowerCase() === "paid")
    .reduce((total, item) => total + (item.totalAmount || 0), 0);

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatPrice = (price = 0) =>
    `৳${price.toLocaleString("en-BD")}`;

  const statusStyle = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-50 text-green-700";
      case "cancelled":
        return "bg-red-50 text-red-600";
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F6F8FC] text-slate-800">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <section className="mb-9">
          <p className="mb-2 text-sm font-medium text-blue-600">
            CUSTOMER DASHBOARD
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Welcome back, {customer?.name || "Customer"}!
              </h1>

              <p className="mt-2 text-slate-500">
                Manage your appointments and salon experience.
              </p>
            </div>

            <Link
              href="/services"
              className="rounded-xl bg-[#1765D1] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Book an Appointment
            </Link>
          </div>
        </section>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}

            <button
              onClick={loadDashboard}
              className="ml-3 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        <section className="mb-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Appointments"
            value={appointments.length}
            icon={<CalendarDays size={22} />}
            color="blue"
          />

          <StatCard
            title="Pending Requests"
            value={pendingCount}
            icon={<Clock3 size={22} />}
            color="amber"
          />

          <StatCard
            title="Confirmed"
            value={confirmedCount}
            icon={<CheckCircle2 size={22} />}
            color="green"
          />

          <StatCard
            title="Total Paid"
            value={formatPrice(totalSpent)}
            icon={<CircleDollarSign size={22} />}
            color="purple"
          />
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                My Appointments
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track and manage your bookings.
              </p>
            </div>

            <button
              onClick={loadDashboard}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw size={15} />
              Refresh
            </button>
          </div>

          {appointments.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Scissors size={25} />
              </div>

              <h3 className="font-semibold text-slate-900">
                No appointments yet
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Your bookings will appear here.
              </p>

              <Link
                href="/services"
                className="mt-5 inline-block rounded-lg bg-[#1765D1] px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Explore Services
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Service</th>
                    <th className="px-6 py-4 font-semibold">Date & Time</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 text-right font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {appointments.map((appointment) => (
                    <tr
                      key={appointment._id}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-800">
                          {appointment.serviceId?.name || "Salon Service"}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {appointment.serviceId?.category || "Appointment"}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-medium text-slate-700">
                          {formatDate(appointment.appointmentDate)}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {appointment.timeSlot}
                        </p>
                      </td>

                      <td className="px-6 py-5 font-semibold text-slate-800">
                        {formatPrice(appointment.totalAmount)}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${statusStyle(
                            appointment.status
                          )}`}
                        >
                          {appointment.status}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-right">
  {appointment.status === "pending" ? (
    <button
      onClick={() => handleCancel(appointment._id)}
      disabled={cancelling === appointment._id}
      className="inline-flex items-center gap-1.5 font-medium text-red-600 hover:text-red-700 disabled:opacity-50"
    >
      {cancelling === appointment._id ? (
        <Loader2 size={15} className="animate-spin" />
      ) : (
        <XCircle size={15} />
      )}
      Cancel
    </button>
  ) : appointment.status === "confirmed" &&
    appointment.paymentStatus === "unpaid" ? (
    <button
      onClick={() => handlePayment(appointment._id)}
      disabled={paying === appointment._id}
      className="rounded-lg bg-[#1765D1] px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
    >
      {paying === appointment._id ? (
        <span className="inline-flex items-center gap-2">
          <Loader2 size={14} className="animate-spin" />
          Processing...
        </span>
      ) : (
        "Pay Now"
      )}
    </button>
  ) : appointment.paymentStatus === "paid" ? (
    <span className="font-semibold text-green-600">
      Paid
    </span>
  ) : (
    <span className="text-xs text-slate-400">
      No action
    </span>
  )}
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mt-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <UserRound size={21} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-slate-900">Your Account</h3>

              <p className="truncate text-sm text-slate-500">
                {customer?.email}
              </p>
            </div>

            <Link
              href="/profile"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Edit Profile
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: "blue" | "amber" | "green" | "purple";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>

        <div className={`rounded-xl p-2.5 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}
