
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Scissors,
  UserRound,
  X,
} from "lucide-react";
import { signOut } from "@/lib/auth-client";
import api from "@/lib/api";

type CurrentUser = {
  id: string;
  name?: string;
  email: string;
  role: "admin" | "customer" | string;
};

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;

    const loadUser = async () => {
      try {
        const response = await api.get("/api/me");

        if (active && response.data?.user) {
          setUser(response.data.user);
        } else if (active) {
          setUser(null);
        }
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    setLoading(true);
    loadUser();

    return () => {
      active = false;
    };
  }, [pathname]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const dashboardPath =
    user?.role === "admin" ? "/admin" : "/dashboard";

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
      setMenuOpen(false);
      setMobileOpen(false);
      router.replace("/");
      router.refresh();
    }
  };

  const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-[#1765D1]"
        >
          <Scissors size={24} />
          SalonBook
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link
            href="/"
            className={`transition hover:text-[#1765D1] ${
              pathname === "/" ? "text-[#1765D1]" : ""
            }`}
          >
            Home
          </Link>

          <Link
            href="/services"
            className={`transition hover:text-[#1765D1] ${
              pathname.startsWith("/services") ? "text-[#1765D1]" : ""
            }`}
          >
            Explore Services
          </Link>

          {user?.role === "customer" && (
            <Link
              href="/dashboard"
              className="transition hover:text-[#1765D1]"
            >
              My Appointments
            </Link>
          )}

          {user?.role === "admin" && (
            <Link
              href="/admin"
              className="transition hover:text-[#1765D1]"
            >
              Admin Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {loading ? (
            <div className="h-10 w-10 animate-pulse rounded-full bg-slate-100" />
          ) : user ? (
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-label="Open profile menu"
                aria-expanded={menuOpen}
                className="flex items-center gap-2 rounded-full border border-slate-200 p-1.5 pr-3 transition hover:border-[#1765D1]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1765D1] text-sm font-bold text-white">
                  {initial}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-slate-500 transition ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-14 z-50 w-64 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-xl">
                  <div className="border-b border-slate-100 px-4 py-4">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {user.name || "SalonBook User"}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {user.email}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold capitalize text-[#1765D1]">
                      {user.role}
                    </span>
                  </div>

                  <div className="p-2">
                    <Link
                      href={dashboardPath}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                    >
                      <LayoutDashboard size={17} />
                      {user.role === "admin"
                        ? "Admin Dashboard"
                        : "Customer Dashboard"}
                    </Link>

                    <Link
                      href="/profile"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 transition hover:bg-slate-50"
                    >
                      <UserRound size={17} />
                      My Profile
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-red-600 transition hover:bg-red-50"
                    >
                      <LogOut size={17} />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/signin"
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:text-[#1765D1]"
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                className="rounded-lg bg-[#1765D1] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1559bd]"
              >
                Create Account
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {mobileOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-slate-700">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-slate-50"
            >
              Home
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 hover:bg-slate-50"
            >
              Explore Services
            </Link>

            {user ? (
              <>
                <Link
                  href={dashboardPath}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 hover:bg-slate-50"
                >
                  {user.role === "admin"
                    ? "Admin Dashboard"
                    : "Customer Dashboard"}
                </Link>
                <Link
                  href="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 hover:bg-slate-50"
                >
                  My Profile
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg px-3 py-3 text-left text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/signin"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 hover:bg-slate-50"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-3 text-[#1765D1] hover:bg-blue-50"
                >
                  Create Account
                </Link>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
