
"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle,
  XCircle,
  Loader2,
  RefreshCw,
} from "lucide-react";
import api from "@/lib/api";

interface Appointment {
  _id: string;
  serviceId?: {
    name?: string;
    price?: number;
    duration?: number;
  } | string;
  customerId?: {
    name?: string;
    email?: string;
  } | string;
  appointmentDate: string;
  timeSlot: string;
  totalAmount: number;
  status: "pending" | "confirmed" | "cancelled";
  createdAt?: string;
}

export default function AdminAppointmentsPage() {
  const router = useRouter();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/appointments");
      setAppointments(response.data.appointments || []);
    } catch (err: any) {
      if (err.response?.status === 401) {
        router.replace("/signin");
        return;
      }

      if (err.response?.status === 403) {
        setError("Access denied. Administrators only.");
      } else {
        setError(
          err.response?.data?.message ||
            "Failed to load appointments."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const updateStatus = async (
    appointment: Appointment,
    status: "confirmed" | "cancelled"
  ) => {
    const action = status === "confirmed" ? "confirm" : "cancel";

    if (!window.confirm(`Are you sure you want to ${action} this appointment?`)) {
      return;
    }

    try {
      setUpdatingId(appointment._id);
      setError("");

      await api.patch(
        `/api/appointments/${appointment._id}/status`,
        { status }
      );

      await loadAppointments();
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          `Failed to ${action} appointment.`
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredAppointments = appointments.filter((appointment) => {
    if (filter === "all") return true;
    return appointment.status === filter;
  });

  const getServiceName = (appointment: Appointment) => {
    return typeof appointment.serviceId === "object"
      ? appointment.serviceId?.name || "Unknown service"
      : "Service information unavailable";
  };

  const getCustomerName = (appointment: Appointment) => {
    return typeof appointment.customerId === "object"
      ? appointment.customerId?.name || "Customer"
      : "Customer";
  };

  const getCustomerEmail = (appointment: Appointment) => {
    return typeof appointment.customerId === "object"
      ? appointment.customerId?.email || ""
      : "";
  };

  const formatDate = (date: string) => {
    if (!date) return "—";

    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const statusStyle = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-50 text-green-700";
      case "cancelled":
        return "bg-red-50 text-red-700";
      default:
        return "bg-amber-50 text-amber-700";
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f8ff]">
        <Loader2 className="h-9 w-9 animate-spin text-[#1765d1]" />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f8ff] text-[#172b4d]">
      <header className="border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <button
            onClick={() => router.push("/admin")}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#1765d1]"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <span className="text-xl font-extrabold text-[#1765d1]">
            Salonbook
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-[#1765d1]">
              <CalendarDays size={17} />
              Admin Panel
            </div>
            <h1 className="mt-2 text-3xl font-bold">
              Appointment Management
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              View and manage all customer appointments.
            </p>
          </div>

          <button
            onClick={loadAppointments}
            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold hover:bg-gray-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <section className="mb-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              label: "Total Appointments",
              value: appointments.length,
            },
            {
              label: "Pending",
              value: appointments.filter((a) => a.status === "pending").length,
            },
            {
              label: "Confirmed",
              value: appointments.filter((a) => a.status === "confirmed").length,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="mt-2 text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-bold">All Appointments</h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredAppointments.length} appointments found
              </p>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#1765d1]"
            >
              <option value="all">All Appointments</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {filteredAppointments.length === 0 ? (
            <div className="p-12 text-center">
              <CalendarDays className="mx-auto text-gray-300" size={36} />
              <p className="mt-3 font-semibold">No appointments found</p>
              <p className="mt-1 text-sm text-gray-500">
                Appointments will appear here when customers make bookings.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-[#f8faff] text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Service</th>
                    <th className="px-5 py-4">Date & Time</th>
                    <th className="px-5 py-4">Amount</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredAppointments.map((appointment) => (
                    <tr key={appointment._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-semibold">
                          {getCustomerName(appointment)}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {getCustomerEmail(appointment) || "—"}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-medium">
                        {getServiceName(appointment)}
                      </td>

                      <td className="px-5 py-4">
                        <p>{formatDate(appointment.appointmentDate)}</p>
                        <p className="mt-1 text-xs text-gray-500">
                          {appointment.timeSlot}
                        </p>
                      </td>

                      <td className="px-5 py-4 font-semibold">
                        ৳{Number(appointment.totalAmount || 0).toLocaleString()}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyle(
                            appointment.status
                          )}`}
                        >
                          {appointment.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          {appointment.status === "pending" && (
                            <button
                              disabled={updatingId === appointment._id}
                              onClick={() =>
                                updateStatus(appointment, "confirmed")
                              }
                              title="Confirm appointment"
                              className="rounded-lg border border-green-200 p-2 text-green-700 hover:bg-green-50 disabled:opacity-50"
                            >
                              {updatingId === appointment._id ? (
                                <Loader2 size={16} className="animate-spin" />
                              ) : (
                                <CheckCircle size={16} />
                              )}
                            </button>
                          )}

                          {(appointment.status === "pending" ||
                            appointment.status === "confirmed") && (
                            <button
                              disabled={updatingId === appointment._id}
                              onClick={() =>
                                updateStatus(appointment, "cancelled")
                              }
                              title="Cancel appointment"
                              className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
                            >
                              <XCircle size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
