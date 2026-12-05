
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  Scissors,
  Clock3,
  ArrowUpDown,
  RefreshCw
} from "lucide-react";

type Service = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: number;
  image?: string;
  createdAt?: string;
};

type ServicesResponse = {
  success: boolean;
  count: number;
  services: Service[];
  message?: string;
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${apiUrl}/api/services`, {
          cache: "no-store"
        });

        const data: ServicesResponse = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Failed to load services.");
        }

        setServices(data.services || []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading services."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [apiUrl]);

  const categories = useMemo(() => {
    return [
      "All",
      ...Array.from(
        new Set(services.map((service) => service.category))
      ).sort()
    ];
  }, [services]);

  const filteredServices = useMemo(() => {
    let result = [...services];

    if (search.trim()) {
      const searchTerm = search.toLowerCase().trim();

      result = result.filter(
        (service) =>
          service.name.toLowerCase().includes(searchTerm)
      );
    }

    if (category !== "All") {
      result = result.filter(
        (service) => service.category === category
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
      );
    }

    return result;
  }, [services, search, category, sort]);

  return (
    <main className="min-h-screen bg-white text-[#172033]">
      {/* Page Header */}
      <section className="border-b border-gray-100 bg-[#F7F9FC]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#1765D1]">
              Our Services
            </p>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Find the right service for you.
            </h1>

            <p className="mt-5 text-base leading-7 text-gray-600">
              Explore available salon services, compare prices,
              and choose the service that suits your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        {/* Search and Filters */}
        <div className="mb-10 flex flex-col gap-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                Available Services
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                {services.length} active services available
              </p>
            </div>

            <div className="relative w-full md:max-w-sm">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services..."
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#1765D1] focus:ring-2 focus:ring-[#1765D1]/10"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                    category === item
                      ? "bg-[#1765D1] text-white"
                      : "border border-gray-200 bg-white text-gray-600 hover:border-[#1765D1] hover:text-[#1765D1]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpDown size={17} className="text-gray-500" />

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#1765D1]"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-gray-100"
              >
                <div className="h-52 bg-gray-100" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-1/3 rounded bg-gray-100" />
                  <div className="h-6 w-2/3 rounded bg-gray-100" />
                  <div className="h-4 w-full rounded bg-gray-100" />
                  <div className="h-4 w-1/2 rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-100 bg-red-50 px-6 py-10 text-center">
            <p className="font-semibold text-red-600">
              Unable to load services
            </p>
            <p className="mt-2 text-sm text-red-500">{error}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#1765D1] px-5 py-3 text-sm font-semibold text-white"
            >
              <RefreshCw size={16} />
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredServices.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-16 text-center">
            <Scissors
              size={36}
              className="mx-auto text-gray-400"
            />
            <h3 className="mt-5 text-xl font-semibold">
              No services found
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {services.length === 0
                ? "There are currently no active services."
                : "Try changing your search or category filter."}
            </p>
            {(search || category !== "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 text-sm font-semibold text-[#1765D1] hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        )}

        {/* Service Cards */}
        {!loading && !error && filteredServices.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => (
              <article
                key={service._id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:border-gray-200 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden bg-[#F1F5F9]">
                  {service.image ? (
                    <img
                      src={service.image}
                      alt={service.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Scissors
                        size={48}
                        strokeWidth={1.2}
                        className="text-gray-300"
                      />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#1765D1] shadow-sm">
                    {service.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-xl font-bold transition group-hover:text-[#1765D1]">
                    {service.name}
                  </h3>

                  <p className="mt-3 min-h-12 text-sm leading-6 text-gray-500">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-xs text-gray-400">Starting from</p>
                      <p className="mt-1 text-xl font-bold text-[#1765D1]">
                        ৳{service.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <Clock3 size={16} />
                      {service.duration} min
                    </div>
                  </div>

                  <Link
                    href={`/services/${service._id}`}
                    className="mt-5 block rounded-xl bg-[#1765D1] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#1054B5]"
                  >
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
