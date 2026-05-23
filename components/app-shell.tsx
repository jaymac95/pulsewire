"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { Search } from "lucide-react";
import { useState } from "react";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { SearchModal } from "@/components/search-modal";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen text-foreground">
      <main className="mx-auto min-h-screen w-full max-w-[430px] px-3 pb-[calc(7.75rem+env(safe-area-inset-bottom))] pt-0">
        <header className="sticky top-0 z-30 -mx-3 mb-4 flex items-center justify-between border-b border-border/70 bg-background/78 px-3 py-3 backdrop-blur-xl">
          <Link href="/">
            <p className="brand-type text-2xl font-semibold tracking-normal">
              Pulse<span className="text-primary">Wire</span>
            </p>
            <p className="text-xs text-muted-foreground">Signal feed online</p>
          </Link>
          <Button aria-label="Search" className="shadow-glow" onClick={() => setSearchOpen(true)} size="icon" variant="soft">
            <Search className="h-4 w-4" />
          </Button>
        </header>
        {children}
      </main>

      <MobileBottomNav onSearch={() => setSearchOpen(true)} />
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
