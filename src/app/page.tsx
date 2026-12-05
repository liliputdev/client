
import Link from "next/link";
import {
  Search,
  Star,
  ArrowRight,
  CalendarDays,
  Scissors,
} from "lucide-react";

type Service = {
  _id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  duration: number;
  image?: string;
};

async function getActiveServices(): Promise<Service[]> {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

    const response = await fetch(`${baseUrl}/api/services`, {
      cache: "no-store",
    });

    if (!response.ok) return [];

    const data = await response.json();
    return Array.isArray(data.services) ? data.services : [];
  } catch (error) {
    console.error("Failed to fetch services:", error);
    return [];
  }
}

const reviews = [
  {
    title: "Amazing experience!",
    comment:
      "Booking was simple, and I found a great salon near me. The service was excellent.",
    name: "Sarah Ahmed",
    location: "Dhaka, Bangladesh",
    rating: 5,
    avatar: "S",
  },
  {
    title: "Highly recommended",
    comment:
      "The booking process was smooth. I really liked how easy it was to explore services.",
    name: "Nusrat Jahan",
    location: "Mirpur, Dhaka",
    rating: 5,
    avatar: "N",
  },
  {
    title: "Great platform",
    comment:
      "I could compare different services and choose the one that suited me best.",
    name: "Tanvir Hasan",
    location: "Uttara, Dhaka",
    rating: 5,
    avatar: "T",
  },
  {
    title: "Very convenient",
    comment:
      "A clean and easy booking experience. I'll definitely use SalonBook again.",
    name: "Maliha Rahman",
    location: "Dhanmondi, Dhaka",
    rating: 5,
    avatar: "M",
  },
];

export default async function Home() {
  const services = await getActiveServices();

  return (
    <main className="bg-white">
      {/* HERO */}
      <section id="home">
        <div className="relative overflow-hidden bg-gradient-to-b from-white via-[#edf3ff] to-[#1765D1] px-5 pb-24 pt-20 text-center sm:pt-24 sm:pb-28">
          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
              Welcome to SalonBook
            </p>

            <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Book Your Service
              <br />
              <span className="text-[#1765D1]">Today</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
              Discover trusted salons and professional beauty services.
              Explore your options and book your next appointment with ease.
            </p>

            <form
              action="/services"
              method="GET"
              className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-2xl bg-white p-3 shadow-xl shadow-blue-950/10 sm:flex-row sm:items-center sm:rounded-full sm:pl-6"
            >
              <div className="flex flex-1 items-center gap-3 px-2">
                <Search className="shrink-0 text-[#1765D1]" size={21} />
                <input
                  type="search"
                  name="search"
                  placeholder="Search Services"
                  className="h-12 w-full min-w-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-[#1765D1] px-9 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1559bd]"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ACTIVE SERVICES */}
      <section id="featured" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex items-center justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#1765D1]">
                Discover
              </p>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                Available Salon Services
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Explore services currently offered by SalonBook.
              </p>
            </div>

            <Link
              href="/services"
              aria-label="Explore all services"
              className="hidden h-11 w-11 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1765D1] transition hover:bg-[#1765D1] hover:text-white sm:flex"
            >
              <ArrowRight size={20} />
            </Link>
          </div>

          {services.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
              <Scissors size={36} className="mx-auto text-slate-400" />
              <h3 className="mt-4 text-lg font-semibold text-slate-800">
                No services available yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Please check back later for available salon services.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.slice(0, 8).map((service) => (
                <Link
                  key={service._id}
                  href={`/services/${service._id}`}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="h-48 overflow-hidden bg-slate-100">
                    {service.image ? (
                      <div
                        role="img"
                        aria-label={service.name}
                        className="h-full w-full bg-cover bg-center transition duration-500 group-hover:scale-105"
                        style={{
                          backgroundImage: `url("${service.image}")`,
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <Scissors size={42} />
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#1765D1]">
                      {service.category}
                    </p>
                    <h3 className="mt-2 text-base font-semibold text-slate-800">
                      {service.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                      {service.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="font-bold text-slate-900">
                        ৳{service.price}
                      </span>
                      <span className="text-xs text-slate-500">
                        {service.duration} min
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-9 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1765D1] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1559bd]"
            >
              Explore All Services
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section id="reviews" className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#1765D1]">
              Testimonials
            </p>
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Experiences from people who use SalonBook.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl bg-[#F5F7FA] p-6 transition hover:shadow-lg"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <Star
                      key={index}
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <h3 className="font-semibold text-slate-800">
                  {review.title}
                </h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-slate-500">
                  {review.comment}
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-slate-200 pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1765D1] font-semibold text-white">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {review.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {review.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section id="get-started">
        <div className="overflow-hidden bg-gradient-to-r from-[#1559BD] to-[#1765D1] px-5 py-16 text-white lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 md:flex-row">
            <div className="max-w-xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-100">
                Your beauty journey starts here
              </p>
              <h2 className="text-3xl leading-tight font-bold sm:text-4xl">
                Discover Professional Salon Services!
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-blue-100">
                Discover professional salon services, connect with trusted
                providers, and manage your appointments in one convenient
                place.
              </p>

              <Link
                href="/services"
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-[#1765D1] transition hover:bg-blue-50"
              >
                <CalendarDays size={18} />
                Book Now
                <ArrowRight size={17} />
              </Link>

              <p className="mt-5 text-xs text-blue-100">
                Your privacy and booking information are important to us.
              </p>
            </div>

            <div className="flex h-52 w-52 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10">
              <div className="flex h-36 w-36 flex-col items-center justify-center rounded-3xl border-2 border-white/70 bg-white/10">
                <CalendarDays size={62} strokeWidth={1.2} />
                <div className="mt-3 flex items-center gap-2">
                  <Scissors size={22} />
                  <span className="text-sm font-semibold tracking-wider">
                    SALONBOOK
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
