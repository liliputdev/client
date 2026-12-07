
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CheckCircle2, ArrowRight } from "lucide-react";

export default function PaymentSuccessPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((current) => {
        if (current <= 1) {
          clearInterval(interval);
          router.replace("/dashboard");
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f8ff] px-5 py-10">
      <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white p-8 text-center shadow-xl sm:p-10">

        <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full bg-green-100 opacity-60" />

          <div className="relative flex h-24 w-24 animate-[scaleIn_0.5s_ease-out] items-center justify-center rounded-full bg-green-100">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 text-white shadow-lg">
              <Check size={38} strokeWidth={3} />
            </div>
          </div>
        </div>

        <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold text-green-600">
          <CheckCircle2 size={17} />
          Payment Successful
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#172b4d]">
          Thank You!
        </h1>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          Your payment has been completed successfully.
          Your appointment payment is confirmed.
        </p>

        <div className="my-8 rounded-2xl bg-[#f5f8ff] p-5">
          <p className="text-sm font-medium text-gray-500">
            Redirecting you to your dashboard in
          </p>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-4xl font-extrabold tabular-nums text-[#1765d1]">
              {countdown}
            </span>
            <span className="text-sm font-semibold text-gray-500">
              seconds
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-[#1765d1] transition-all duration-1000 ease-linear"
              style={{ width: `${(countdown / 10) * 100}%` }}
            />
          </div>
        </div>

        <button
          onClick={() => router.replace("/dashboard")}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1765d1] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#1559bd]"
        >
          Go to Dashboard
          <ArrowRight size={18} />
        </button>

        <p className="mt-6 text-xs text-gray-400">
          Thank you for choosing SalonBook.
        </p>
      </div>

      <style jsx global>{`
        @keyframes scaleIn {
          from {
            transform: scale(0.5);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </main>
  );
}
