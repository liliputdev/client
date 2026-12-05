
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

import { useSession } from "@/lib/auth-client";
import api from "@/lib/api";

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

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM"
];

function getTomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function ServiceDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const serviceId = params.id as string;

  const { data: session, isPending: sessionLoading } = useSession();

  const userRole = (
    session?.user as { role?: string } | undefined
  )?.role;

  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showBookingForm, setShowBookingForm] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [notes, setNotes] = useState("");

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);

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

  const handleBooking = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setBookingError("");

    if (!appointmentDate || !timeSlot) {
      setBookingError("Please select an appointment date and time.");
      return;
    }

    const selectedDate = new Date(`${appointmentDate}T00:00:00`);

    if (selectedDate.getDay() === 0) {
      setBookingError("Sunday is closed. Please select another day.");
      return;
    }

    try {
      setBookingLoading(true);

      await api.post("/api/appointments", {
        serviceId: service?._id,
        appointmentDate,
        timeSlot,
        notes: notes.trim()
      });

      setBookingSuccess(true);
      setShowBookingForm(false);
      setAppointmentDate("");
      setTimeSlot("");
      setNotes("");
    } catch (err: unknown) {
      const error = err as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      setBookingError(
        error.response?.data?.message ||
          "Unable to create your appointment. Please try again."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading || sessionLoading) {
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

            {/* Booking Success */}
            {bookingSuccess && (
              <div className="mt-6 rounded-xl border border-green-200 bg-green-50 p-5">
                <div className="flex items-center gap-2 font-semibold text-green-700">
                  <CheckCircle2 size={20} />
                  Appointment requested successfully!
                </div>

                <p className="mt-2 text-sm leading-6 text-green-700">
                  Your appointment is pending admin confirmation.
                  You can check its status from your dashboard.
                </p>

                <Link
                  href="/dashboard"
                  className="mt-4 inline-flex text-sm font-semibold text-[#1765D1] hover:underline"
                >
                  View My Appointments →
                </Link>
              </div>
            )}

            {/* Guest */}
            {!session && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    router.push(
                      `/signin?redirect=${encodeURIComponent(
                        `/services/${service._id}`
                      )}`
                    )
                  }
                  className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#1765D1] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#1054B5]"
                >
                  <CalendarDays size={20} />
                  Sign In to Book This Service
                </button>

                <p className="mt-3 text-center text-xs leading-5 text-gray-400">
                  Sign in with your customer account to request an appointment.
                </p>
              </>
            )}

            {/* Admin */}
            {session && userRole !== "customer" && (
              <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800">
                Admin accounts cannot book appointments. Please use a customer account.
              </div>
            )}

            {/* Customer */}
            {session && userRole === "customer" && !bookingSuccess && (
              <>
                {!showBookingForm ? (
                  <button
                    type="button"
                    onClick={() => setShowBookingForm(true)}
                    className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#1765D1] px-6 py-4 text-base font-semibold text-white transition hover:bg-[#1054B5]"
                  >
                    <CalendarDays size={20} />
                    Book This Service
                  </button>
                ) : (
                  <form
                    onSubmit={handleBooking}
                    className="mt-8 rounded-2xl border border-gray-200 p-6"
                  >
                    <h2 className="text-xl font-bold text-gray-900">
                      Book Your Appointment
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                      Choose your preferred date and time.
                    </p>

                    <div className="mt-6">
                      <label
                        htmlFor="appointmentDate"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Appointment Date
                      </label>

                      <input
                        id="appointmentDate"
                        type="date"
                        required
                        min={getTomorrowDate()}
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#1765D1] focus:ring-2 focus:ring-blue-100"
                      />

                      <p className="mt-2 text-xs text-gray-400">
                        Monday–Saturday. Sunday is closed.
                      </p>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="timeSlot"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Available Time
                      </label>

                      <select
                        id="timeSlot"
                        required
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#1765D1] focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="">Select a time slot</option>

                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="notes"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Additional Notes (Optional)
                      </label>

                      <textarea
                        id="notes"
                        rows={3}
                        maxLength={500}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any special requests?"
                        className="w-full resize-none rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#1765D1] focus:ring-2 focus:ring-blue-100"
                      />
                    </div>

                    {bookingError && (
                      <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                        {bookingError}
                      </div>
                    )}

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                      <button
                        type="submit"
                        disabled={bookingLoading}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1765D1] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1054B5] disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {bookingLoading ? (
                          <>
                            <LoaderCircle size={18} className="animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <CalendarDays size={18} />
                            Confirm Appointment
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        disabled={bookingLoading}
                        onClick={() => {
                          setShowBookingForm(false);
                          setBookingError("");
                        }}
                        className="rounded-xl border border-gray-300 px-5 py-3.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}

                {!showBookingForm && (
                  <p className="mt-3 text-center text-xs leading-5 text-gray-400">
                    Office hours: Monday–Saturday, 10:00 AM–6:00 PM.
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
