"use client";

import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

const NAV_ITEMS = [
  { href: "/", label: "Dashboard" },
  { href: "/transactions", label: "Transações" },
  { href: "/subscription", label: "Assinatura" },
] as const;

const ClerkUserButton = ({ showName }: { showName: boolean }) => {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  if (!isClient) {
    return (
      <div
        className={`rounded-full bg-muted ${showName ? "h-8 w-24" : "size-8"}`}
        aria-hidden
      />
    );
  }

  return <UserButton showName={showName} />;
};

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-background/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm">
      <nav className="page-gutter flex h-14 items-center justify-between md:h-16">
        <div className="flex min-w-0 items-center gap-8">
          <Link href="/" className="shrink-0" aria-label="Finance AI">
            <Image
              src="/logo.svg"
              width={148}
              height={33}
              alt="Finance AI"
              className="h-7 w-auto md:h-8"
              priority
            />
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-sm transition-colors active:opacity-80 ${
                    isActive
                      ? "bg-primary/10 font-semibold text-primary"
                      : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center">
          <div className="md:hidden">
            <ClerkUserButton showName={false} />
          </div>
          <div className="hidden md:block">
            <ClerkUserButton showName />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
