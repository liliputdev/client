
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F5F7FA] px-5 pb-10 pt-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <Link
            href="/"
            className="text-5xl font-extrabold tracking-tight text-[#172B4D] sm:text-7xl lg:text-8xl"
          >
            SalonBook
          </Link>
          <p className="mt-3 text-sm text-slate-500">
            Your style, your choice, your appointment.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 border-t border-slate-200 py-10 md:grid-cols-4">
          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900">
              About SalonBook
            </h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/" className="hover:text-[#1765D1]">About Us</Link></li>
              <li><Link href="/services" className="hover:text-[#1765D1]">Our Services</Link></li>
              <li><Link href="/services" className="hover:text-[#1765D1]">Explore Services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900">
              Your Account
            </h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/signin" className="hover:text-[#1765D1]">Sign In</Link></li>
              <li><Link href="/signup" className="hover:text-[#1765D1]">Create Account</Link></li>
              <li><Link href="/dashboard" className="hover:text-[#1765D1]">My Appointments</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900">
              Information
            </h3>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/privacy" className="hover:text-[#1765D1]">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-[#1765D1]">Terms & Conditions</Link></li>
              <li><Link href="/help" className="hover:text-[#1765D1]">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900">
              Follow SalonBook
            </h3>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-[#1765D1] transition hover:bg-[#1765D1] hover:text-white"
              >
                f
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-[#1765D1] transition hover:bg-[#1765D1] hover:text-white"
              >
                IG
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} SalonBook. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
