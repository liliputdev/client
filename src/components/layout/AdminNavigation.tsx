
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Scissors,
  CreditCard,
  Menu,
  X,
  PanelLeftClose,
} from "lucide-react";

const links = [
  {
    label: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/admin/appointments",
    icon: CalendarDays,
  },
  {
    label: "Customers",
    href: "/admin/customers",
    icon: Users,
  },
  {
    label: "Manage Services",
    href: "/admin#services",
    icon: Scissors,
  },
  {
    label: "Transactions",
    href: "/admin/transactions",
    icon: CreditCard,
  },
];

export default function AdminNavigation() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    if (href === "/admin#services") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Mobile menu button */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <span className="font-bold text-[#172b4d]">Admin Menu</span>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="rounded-lg border border-gray-200 bg-white p-2 text-[#1765d1]"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile backdrop */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64
          border-r border-gray-100 bg-white p-5 shadow-sm
          transition-transform duration-300
          lg:sticky lg:top-0 lg:z-10 lg:h-screen
          lg:translate-x-0 lg:shadow-none
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        <div className="mb-9 flex items-center justify-between">
          <Link
            href="/admin"
            onClick={() => setMobileOpen(false)}
            className="text-xl font-extrabold tracking-tight text-[#1765d1]"
          >
            SalonBook
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
          Admin Panel
        </div>

        <nav className="space-y-2">
          {links.map(({ label, href, icon: Icon }) => {
            const active = isActive(href);

            return (
              <Link
                key={label}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#1765d1] text-white shadow-sm"
                    : "text-gray-600 hover:bg-[#f1f6ff] hover:text-[#1765d1]"
                }`}
              >
                <Icon size={19} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 hidden rounded-xl bg-[#f1f6ff] p-4 lg:block">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1765d1]">
            <PanelLeftClose size={17} />
            SalonBook Admin
          </div>
          <p className="mt-1 text-xs text-gray-500">
            Manage your salon platform
          </p>
        </div>
      </aside>
    </>
  );
}
