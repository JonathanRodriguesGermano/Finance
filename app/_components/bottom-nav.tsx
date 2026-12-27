"use client";

import {
  ArrowLeftRightIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/transactions", label: "Transações", icon: ArrowLeftRightIcon },
  { href: "/subscription", label: "Assinatura", icon: CreditCardIcon },
] as const;

const BottomNav = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegação principal"
      className="pb-safe px-safe fixed-layer fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.07] bg-[#0E0F11] md:hidden"
    >
      <ul className="grid h-[var(--bottom-nav-height)] grid-cols-3">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-full min-h-11 flex-col items-center justify-center gap-1 text-[11px] transition-colors active:opacity-80 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon
                  className="size-5"
                  strokeWidth={isActive ? 2.25 : 1.75}
                  aria-hidden
                />
                <span className={isActive ? "font-semibold" : "font-medium"}>
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomNav;
