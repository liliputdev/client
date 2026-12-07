
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Scissors,
  CreditCard,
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

  return (
    <nav className="mb-8 flex flex-wrap gap-2 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
      {links.map(({ label, href, icon: Icon }) => {
        const active =
          pathname === href ||
          (href === "/admin" && pathname === "/admin");

        return (
          <Link
            key={label}
            href={href}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              active
                ? "bg-[#1765d1] text-white"
                : "text-gray-600 hover:bg-[#f1f6ff] hover:text-[#1765d1]"
            }`}
          >
            <Icon size={17} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
