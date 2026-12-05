
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Users,
  Search,
  Loader2,
  RefreshCw,
  ShieldCheck,
  ShieldBan,
} from "lucide-react";
import api from "@/lib/api";

interface Customer {
  id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
  isBlocked: boolean;
  createdAt?: string;
}

export default function AdminCustomersPage() {
  const router = useRouter();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadCustomers = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/users");
      setCustomers(response.data.users || []);
    } catch (err: any) {
      if (err.response?.status === 401) {
        router.replace("/signin");
        return;
      }

      if (err.response?.status === 403) {
        setError("Access denied. Administrators only.");
      } else {
        setError(
          err.response?.data?.message || "Failed to load customers."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const updateBlockStatus = async (customer: Customer) => {
    const action = customer.isBlocked ? "unblock" : "block";

    if (
      !window.confirm(
        `Are you sure you want to ${action} ${customer.name}'s account?`
      )
    ) {
      return;
    }

    try {
      setUpdatingId(customer.id);
      setError("");

      await api.patch(`/api/users/${customer.id}/${action}`);

      await loadCustomers();
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          `Failed to ${action} customer account.`
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch =
        `${customer.name} ${customer.email}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" || customer.isBlocked === (filter === "blocked");

      return (
        customer.role === "customer" &&
        matchesSearch &&
        matchesFilter
      );
    });
  }, [customers, search, filter]);

  const totalCustomers = customers.filter(
    (customer) => customer.role === "customer"
  ).length;

  const blockedCustomers = customers.filter(
    (customer) =>
      customer.role === "customer" && customer.isBlocked
  ).length;

  const activeCustomers = totalCustomers - blockedCustomers;

  const formatDate = (date?: string) => {
    if (!date) return "—";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "—";

    return parsed.toLocaleDateString("en-BD", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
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
              <Users size={17} />
              Admin Panel
            </div>

            <h1 className="mt-2 text-3xl font-bold">
              Customer Management
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Manage registered customers and account access.
            </p>
          </div>

          <button
            onClick={loadCustomers}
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

        <section className="grid gap-5 sm:grid-cols-3">
          {[
            {
              label: "Total Customers",
              value: totalCustomers,
            },
            {
              label: "Active Accounts",
              value: activeCustomers,
            },
            {
              label: "Blocked Accounts",
              value: blockedCustomers,
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="mt-3 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-bold">All Customers</h2>
              <p className="mt-1 text-xs text-gray-500">
                {filteredCustomers.length} customers found
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name or email..."
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#1765d1] sm:w-64"
                />
              </div>

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#1765d1]"
              >
                <option value="all">All Accounts</option>
                <option value="active">Active Accounts</option>
                <option value="blocked">Blocked Accounts</option>
              </select>
            </div>
          </div>

          {filteredCustomers.length === 0 ? (
            <div className="p-12 text-center">
              <Users
                size={36}
                className="mx-auto text-gray-300"
              />
              <p className="mt-3 font-semibold">
                No customers found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or account filter.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left text-sm">
                <thead className="bg-[#f8faff] text-xs uppercase text-gray-500">
                  <tr>
                    <th className="px-5 py-4">Customer</th>
                    <th className="px-5 py-4">Email</th>
                    <th className="px-5 py-4">Joined</th>
                    <th className="px-5 py-4">Account Status</th>
                    <th className="px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredCustomers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="hover:bg-gray-50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f6ff] font-bold text-[#1765d1]">
                            {customer.name?.charAt(0)?.toUpperCase() || "C"}
                          </div>

                          <span className="font-semibold">
                            {customer.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {customer.email}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {formatDate(customer.createdAt)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            customer.isBlocked
                              ? "bg-red-50 text-red-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {customer.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end">
                          <button
                            disabled={updatingId === customer.id}
                            onClick={() => updateBlockStatus(customer)}
                            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
                              customer.isBlocked
                                ? "border-green-200 text-green-700 hover:bg-green-50"
                                : "border-red-200 text-red-600 hover:bg-red-50"
                            }`}
                          >
                            {updatingId === customer.id ? (
                              <Loader2
                                size={15}
                                className="animate-spin"
                              />
                            ) : customer.isBlocked ? (
                              <ShieldCheck size={15} />
                            ) : (
                              <ShieldBan size={15} />
                            )}

                            {customer.isBlocked ? "Unblock" : "Block"}
                          </button>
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
