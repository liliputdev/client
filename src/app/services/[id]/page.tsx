
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Scissors,
  CheckCircle2,
  AlertCircle,
  LoaderCircle
} from "lucide-react";

type Service = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: number;
  image?: string;
  isActive: boolean;
  createdAt?: string;
};

type ServiceResponse = {
  success: boolean;
  service?: Service;
  message?: string;
};

export default function ServiceDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const serviceId = params.id as string;

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  useEffect(() => {
    if (!serviceId) return;

    const fetchService = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${apiUrl}/api/services/${serviceId}`,
          { cache: "no-store" }
        );

        const data: ServiceResponse = await response.json();

        if (!response.ok || !data.success || !data.service) {
          throw new Error(
            data.message || "Unable to find this service."
          );
        }

        setService(data.service);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while loading this service."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchService();
  }, [apiUrl, serviceId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-5">
        <div className="text-center">
          <LoaderCircle
            size={36}
            className="mx-auto animate-spin text-[#1765D1]"
          />
          <p className="mt-4 text-sm text-gray-500">
            Loading service details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !service) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white px-5">
        <div className="max-w-md text-center">
          <AlertCircle
            size={42}
            className="mx-auto text-red-500"
          />

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Service not found
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            {error || "This service is unavailable or may have been removed."}
          </p>

          <Link
            href="/services"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1765D1] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1054B5]"
          >
            <ArrowLeft size={17} />
            Back to Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white text-[#172033]">
      {/* Breadcrumb */}
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-[#1765D1]"
          >
            <ArrowLeft size={17} />
            Back to Services
          </Link>
        </div>
      </section>

      {/* Service Details */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Service Image */}
          <div className="overflow-hidden rounded-2xl bg-[#F1F5F9]">
            {service.image ? (
              <img
                src={service.image}
                alt={service.name}
                className="h-full min-h-[320px] max-h-[560px] w-full object-cover"
              />
            ) : (
              <div className="flex min-h-[380px] items-center justify-center">
                <Scissors
                  size={80}
                  strokeWidth={1}
                  className="text-gray-300"
                />
              </div>
            )}
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center">
            <span className="w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1765D1]">
              {service.category}
            </span>

            <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {service.name}
            </h1>

            <p className="mt-6 whitespace-pre-line text-base leading-8 text-gray-600">
              {service.description}
            </p>

            {/* Price and Duration */}
            <div className="mt-9 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-gray-200 p-5">
                <p className="text-sm text-gray-500">
                  Service Price
                </p>
                <p className="mt-2 text-3xl font-bold text-[#1765D1]">
                  ৳{service.price}
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 p-5">
                <p className="text-sm text-gray-500">
                  Duration
                </p>
                <p className="mt-2 flex items-center gap-2 text-2xl font-bold text-gray-900">
                  <Clock3 size={21} />
                  {service.duration} min
                </p>
              </div>
            </div>

            {/* Availability */}
            <div className="mt-7 flex items-center gap-2 text-sm font-medium text-green-700">
              <CheckCircle2 size={18} />
              Available for booking
            </div>

            {/* Booking Action */}
            <button
              type="button"
              onClick={() => router.push(`/signin?redirect=/services/${service._id}`)}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#1765D1] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#1054B5]"
            >
              <CalendarDays size={20} />
              Sign In to Book This Service
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-gray-400">
              Sign in with your customer account to request an appointment.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
