"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, ChartNoAxesColumnIncreasing, Home, Layers3, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/trending", label: "Trending", icon: ChartNoAxesColumnIncreasing },
  { href: "/perspectives", label: "Perspectives", icon: Layers3 },
  { href: "/saved", label: "Saved", icon: Bookmark }
];

export function MobileBottomNav({ onSearch }: { onSearch: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/82 px-2 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl">
      <div className="mx-auto grid max-w-[430px] grid-cols-5 items-center gap-1">
        {navItems.slice(0, 2).map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              className={cn(
                "grid min-h-14 place-items-center rounded-2xl text-[10px] font-medium text-muted-foreground",
                active && "bg-primary/12 text-primary ring-1 ring-primary/25"
              )}
              href={item.href}
              key={item.href}
            >
              <Icon className="mb-1 h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
        <Button aria-label="Search" className="mx-auto h-12 w-12 shadow-glow" onClick={onSearch} size="icon">
          <Search className="h-5 w-5" />
        </Button>
        {navItems.slice(2).map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              className={cn(
                "grid min-h-14 place-items-center rounded-2xl text-[10px] font-medium text-muted-foreground",
                active && "bg-primary/12 text-primary ring-1 ring-primary/25"
              )}
              href={item.href}
              key={item.href}
            >
              <Icon className="mb-1 h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
