"use client";

import { useMemo, useState } from "react";
import { TrendingTopicCard } from "@/components/trending-topic-card";
import { Button } from "@/components/ui/button";
import { categories, trends } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function TrendingPage() {
  const [active, setActive] = useState("All");
  const filtered = useMemo(
    () => (active === "All" ? trends : trends.filter((trend) => trend.category === active)),
    [active]
  );

  return (
    <div className="space-y-5">
      <header className="glass-panel rounded-[1.75rem] p-4">
        <p className="text-sm font-semibold uppercase text-primary">Signals, not noise</p>
        <h1 className="mt-2 text-[1.95rem] font-semibold leading-[1.05] tracking-normal">
          Trending topics
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Track momentum before it becomes mainstream.
        </p>
      </header>

      <div className="sticky top-[4.25rem] z-20 -mx-3 flex gap-2 overflow-x-auto border-b border-border/70 bg-background/80 px-3 pb-3 pt-1 backdrop-blur-xl">
        {categories.map((category) => (
          <Button
            className={cn("shrink-0", active === category && "bg-primary text-primary-foreground")}
            key={category}
            onClick={() => setActive(category)}
            size="sm"
            variant={active === category ? "default" : "outline"}
          >
            {category}
          </Button>
        ))}
      </div>

      <section className="grid gap-4">
        {filtered.map((trend) => (
          <TrendingTopicCard key={trend.id} trend={trend} />
        ))}
      </section>
    </div>
  );
}
