
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Heart,
  Search,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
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

const benefits = [
  {
    icon: Search,
    title: "Explore with ease",
    description:
      "Browse available salon services and discover options that match your needs.",
  },
  {
    icon: Wallet,
    title: "Transparent pricing",
    description:
      "Compare the displayed service prices before choosing what works for you.",
  },
  {
    icon: CalendarDays,
    title: "Convenient booking",
    description:
      "Choose a service and submit your appointment request online.",
  },
  {
    icon: ShieldCheck,
    title: "Your account, your bookings",
    description:
      "Manage your profile and keep track of your appointments from your dashboard.",
  },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "Explore available services and find something that suits your style.",
  },
  {
    number: "02",
    icon: CalendarDays,
    title: "Choose a time",
    description:
      "Open a service, review its details and select your preferred appointment time.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Enjoy your experience",
    description:
      "Submit your booking and follow its status through your customer dashboard.",
  },
];

const inspiration = [
  {
    title: "A fresh new look",
    subtitle: "Hair styling inspiration",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=900&q=85",
  },
  {
    title: "Time for self-care",
    subtitle: "Beauty and skincare",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85",
  },
  {
    title: "The finishing touch",
    subtitle: "Beauty details",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900&q=85",
  },
];

const faqs = [
  {
    question: "How do I book a salon service?",
    answer:
      "Explore the available services, open the service you want, choose an available appointment date and time, and submit your booking.",
  },
  {
    question: "Can I see service prices before booking?",
    answer:
      "Yes. Available service cards display their listed prices and estimated duration so you can compare your options.",
  },
  {
    question: "How can I check my appointments?",
    answer:
      "Sign in to your customer account and visit your dashboard to review your appointment information and booking status.",
  },
  {
    question: "Do I need an account to book?",
    answer:
      "You need to sign in to your SalonBook customer account to complete the appointment booking process.",
  },
];

const heroImage =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&q=90";

export default async function Home() {
  const services = await getActiveServices();

  const categories = Array.from(
    new Set(
      services
        .map((service) => service.category?.trim())
        .filter((category): category is string => Boolean(category))
    )
  ).slice(0, 6);

  const featuredServices = services.slice(0, 4);

  return (
    <main className="overflow-hidden bg-[#FAF9F6] text-[#20242C]">

      {/* HERO */}
      <section className="px-5 pb-14 pt-10 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

          <div className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DCE5F3] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#1765D1]">
              <Sparkles size={15} />
              Your beauty, your way
            </div>

            <h1 className="max-w-2xl text-[43px] leading-[1.12] font-semibold tracking-[-0.055em] sm:text-6xl lg:text-[72px]">
              A little time
              <br />
              for <span className="text-[#1765D1]">yourself.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#737780] sm:text-lg">
              Discover beauty and salon services, explore your options,
              and find the right appointment for your next refresh.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#1765D1] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-900/10 transition hover:-translate-y-1 hover:bg-[#1054B5]"
              >
                Explore Services
                <ArrowUpRight size={19} />
              </Link>

              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-xl border border-[#E1E3E8] bg-white px-7 py-4 text-sm font-semibold text-[#252A34] transition hover:border-[#1765D1] hover:text-[#1765D1]"
              >
                Create an Account
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[#E8E6E0] pt-7">
              <div className="flex items-center gap-2 text-sm text-[#646A74]">
                <Check size={17} className="text-[#1765D1]" />
                Explore services
              </div>
              <div className="flex items-center gap-2 text-sm text-[#646A74]">
                <Check size={17} className="text-[#1765D1]" />
                Compare prices
              </div>
              <div className="flex items-center gap-2 text-sm text-[#646A74]">
                <Check size={17} className="text-[#1765D1]" />
                Book online
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[400px] overflow-hidden rounded-[30px] bg-[#E8E5DE] sm:h-[520px] lg:h-[590px]">
              <div
                role="img"
                aria-label="Beautiful modern salon interior"
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url("${heroImage}")` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

              <div className="absolute bottom-7 left-7 right-7 text-white sm:bottom-10 sm:left-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                  Make time for yourself
                </p>
                <p className="mt-3 max-w-md text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                  Your next favorite beauty experience starts here.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-2 hidden rounded-2xl border border-[#EAE8E1] bg-white p-5 shadow-xl sm:block lg:-left-10">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1765D1]">
                  <CalendarDays size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Your next appointment</p>
                  <p className="mt-1 text-xs text-[#898D95]">
                    Just a few clicks away
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-3 top-10 hidden rounded-2xl border border-[#EAE8E1] bg-white p-4 shadow-xl sm:block lg:-right-6">
              <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-[#1765D1]" />
                <span className="text-sm font-semibold">Your style matters.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-y border-[#EAE8E1] bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#EAE8E1]">
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-semibold">Discover</span>
            <span className="text-sm text-[#898D95]">
              Explore available services
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-semibold">Compare</span>
            <span className="text-sm text-[#898D95]">
              Review prices and duration
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-semibold">Book</span>
            <span className="text-sm text-[#898D95]">
              Arrange your appointment online
            </span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
                Explore possibilities
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Find your kind of care.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#81858C]">
                Browse the service categories currently available on SalonBook.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1765D1] transition hover:gap-3"
            >
              All services <ArrowRight size={17} />
            </Link>
          </div>

          {categories.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {categories.map((category, index) => (
                <Link
                  href="/services"
                  key={category}
                  className="group flex min-h-40 flex-col justify-between rounded-2xl border border-[#EAE8E1] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#1765D1]/30 hover:shadow-xl hover:shadow-blue-950/5 sm:min-h-48 sm:p-6"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#1765D1] transition group-hover:bg-[#1765D1] group-hover:text-white">
                    {index % 3 === 0 ? (
                      <Scissors size={21} />
                    ) : index % 3 === 1 ? (
                      <Sparkles size={21} />
                    ) : (
                      <Heart size={21} />
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold leading-5 text-[#252A34]">
                      {category}
                    </h3>
                    <p className="mt-2 flex items-center gap-1 text-xs text-[#969AA2] group-hover:text-[#1765D1]">
                      Explore <ArrowUpRight size={13} />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DADDE4] bg-white px-6 py-12 text-center">
              <Scissors className="mx-auto text-[#A0A5AE]" size={32} />
              <p className="mt-4 font-semibold">Categories are coming soon</p>
              <p className="mt-2 text-sm text-[#898D95]">
                Explore the services page to see current availability.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex text-sm font-semibold text-[#1765D1]"
              >
                Explore services <ArrowRight size={15} className="ml-2" />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
                Handpicked for discovery
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Explore available services.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#81858C]">
                Discover the services listed by SalonBook and find an option
                that fits your preferences.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1765D1] transition hover:gap-3"
            >
              View all services <ArrowRight size={17} />
            </Link>
          </div>

          {featuredServices.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredServices.map((service) => (
                <Link
                  href={`/services/${service._id}`}
                  key={service._id}
                  className="group overflow-hidden rounded-2xl border border-[#ECEBE7] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5"
                >
                  <div className="relative h-56 overflow-hidden bg-[#F0F0EC]">
                    {service.image ? (
                      <div
                        role="img"
                        aria-label={service.name}
                        className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-105"
                        style={{
                          backgroundImage: `url("${service.image}")`,
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#A1A5AC]">
                        <Scissors size={42} strokeWidth={1.2} />
                      </div>
                    )}

                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#1765D1] shadow-sm">
                      {service.category}
                    </span>

                    <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#252A34] shadow-md transition group-hover:bg-[#1765D1] group-hover:text-white">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold tracking-tight text-[#252A34] transition group-hover:text-[#1765D1]">
                      {service.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 min-h-11 text-sm leading-6 text-[#898D95]">
                      {service.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[#ECEBE7] pt-4">
                      <div>
                        <p className="text-[11px] text-[#999DA5]">
                          Listed price
                        </p>
                        <p className="mt-1 text-lg font-bold text-[#252A34]">
                          ৳{service.price}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-[#898D95]">
                        <Clock3 size={14} />
                        {service.duration} min
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DADDE4] bg-[#FAF9F6] px-6 py-16 text-center">
              <Sparkles size={36} className="mx-auto text-[#A0A5AE]" />
              <h3 className="mt-4 text-lg font-semibold">
                New services are on their way
              </h3>
              <p className="mt-2 text-sm text-[#898D95]">
                There are no active services to display right now.
                Please check back later.
              </p>
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded-xl bg-[#1765D1] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#1054B5]"
            >
              Browse All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* EDITORIAL STORY */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div
                role="img"
                aria-label="Beauty salon interior"
                className="h-64 rounded-[24px] bg-cover bg-center sm:h-80"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=900&q=85)",
                }}
              />
              <div
                role="img"
                aria-label="Professional hair styling"
                className="mt-12 h-64 rounded-[24px] bg-cover bg-center sm:h-80"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&q=85)",
                }}
              />
            </div>

            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-2xl border border-[#ECEBE7] bg-white px-6 py-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF3FF] text-[#1765D1]">
                  <Heart size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Make it your moment</p>
                  <p className="mt-1 text-xs text-[#969AA2]">
                    Find time for self-care
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 lg:pt-0">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
              More than an appointment
            </p>

            <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
              Because feeling good starts with taking time for yourself.
            </h2>

            <p className="mt-6 text-base leading-8 text-[#81858C]">
              Finding the right salon service should feel simple. SalonBook
              brings service discovery and appointment booking together in
              one convenient place.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Explore services in one place.",
                "Review service details before booking.",
                "Manage your appointments through your account.",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E7F0FF] text-[#1765D1]">
                    <Check size={15} />
                  </div>
                  <p className="text-sm leading-6 text-[#555B65]">{item}</p>
                </div>
              ))}
            </div>

            <Link
              href="/services"
              className="mt-9 inline-flex items-center gap-2 rounded-xl border border-[#1765D1] px-7 py-3.5 text-sm font-semibold text-[#1765D1] transition hover:bg-[#1765D1] hover:text-white"
            >
              Discover SalonBook
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* INSPIRATION GALLERY */}
      <section className="bg-[#20242C] px-5 py-20 text-white sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-11 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#9ABFFF]">
                A little inspiration
              </p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Your next look starts with an idea.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/55">
                Explore beauty inspiration and discover the kind of experience
                you would love to book.
              </p>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#9ABFFF]"
            >
              Find a service <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {inspiration.map((item, index) => (
              <Link
                href="/services"
                key={item.title}
                className={`group relative overflow-hidden rounded-[22px] ${
                  index === 1 ? "md:mt-10" : ""
                }`}
              >
                <div
                  role="img"
                  aria-label={item.title}
                  className="h-[340px] bg-cover bg-center transition duration-700 group-hover:scale-105 sm:h-[410px]"
                  style={{ backgroundImage: `url("${item.image}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <p className="text-xs font-medium text-white/70">
                    {item.subtitle}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <h3 className="text-xl font-semibold">{item.title}</h3>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#20242C] transition group-hover:bg-[#1765D1] group-hover:text-white">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
              Simple from start to finish
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your appointment in three steps.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#898D95]">
              A straightforward way to discover services and arrange your
              next appointment.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative rounded-2xl border border-[#ECEBE7] bg-[#FAF9F6] p-8 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2FF] text-[#1765D1]">
                      <Icon size={25} />
                    </div>
                    <span className="text-4xl font-semibold tracking-tighter text-[#E2E3E2]">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#898D95]">
                    {step.description}
                  </p>

                  {index !== 2 && (
                    <div className="absolute -right-4 top-1/2 z-10 hidden h-8 w-8 items-center justify-center rounded-full border border-[#ECEBE7] bg-white text-[#1765D1] md:flex">
                      <ArrowRight size={15} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY SALONBOOK */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
                The SalonBook difference
              </p>
              <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
                Everything starts with a better way to discover.
              </h2>
              <p className="mt-5 text-sm leading-8 text-[#898D95]">
                Spend less time searching and more time finding the service
                that feels right. SalonBook makes the discovery and booking
                process easier to navigate.
              </p>

              <Link
                href="/services"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#1765D1] hover:gap-3"
              >
                Start exploring <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid gap-7 sm:grid-cols-2">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <article
                    key={benefit.title}
                    className="rounded-2xl border border-[#EAE8E1] bg-white p-7 transition hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2FF] text-[#1765D1]">
                      <Icon size={23} />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold">
                      {benefit.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#898D95]">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1765D1]">
              Need to know?
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
              A few things you might be wondering.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#898D95]">
              Here are some answers to help you get started with SalonBook.
            </p>

            <div className="mt-8 rounded-2xl bg-[#F2F6FF] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1765D1]">
                  <Heart size={20} />
                </div>
                <p className="text-sm font-semibold">Still have questions?</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-[#747B87]">
                Sign in to your account to manage your appointments and
                explore the available services.
              </p>
              <Link
                href="/signin"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1765D1]"
              >
                Sign in <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="divide-y divide-[#ECEBE7] border-t border-[#ECEBE7]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-semibold text-[#252A34] marker:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F4F8] text-[#1765D1] transition group-open:rotate-45">
                    <span className="text-xl font-normal">+</span>
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-[#898D95]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#1765D1] px-7 py-16 text-white sm:px-14 lg:px-20 lg:py-20">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/15" />
          <div className="absolute -right-5 -top-20 h-64 w-64 rounded-full border border-white/15" />
          <div className="absolute -bottom-40 right-1/3 h-72 w-72 rounded-full bg-white/5 blur-2xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em]">
              <Star size={14} />
              Your time starts here
            </div>

            <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Ready for a little refresh?
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-8 text-white/80 sm:text-base">
              Explore available services, discover something new, and take
              the first step toward your next appointment.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-semibold text-[#1765D1] transition hover:-translate-y-1 hover:bg-[#F1F5FF]"
              >
                Explore Services
                <ArrowUpRight size={18} />
              </Link>

              <Link
                href="/signup"
                className="inline-flex items-center justify-center rounded-xl border border-white/40 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Join SalonBook
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
