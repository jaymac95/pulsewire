"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { articles, trends } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function SearchModal({
  open,
  onOpenChange
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) {
      return { articleResults: articles.slice(0, 3), trendResults: trends.slice(0, 3) };
    }

    return {
      articleResults: articles.filter(
        (article) =>
          article.title.toLowerCase().includes(normalized) ||
          article.category.toLowerCase().includes(normalized) ||
          article.summary.toLowerCase().includes(normalized)
      ),
      trendResults: trends.filter(
        (trend) =>
          trend.topic.toLowerCase().includes(normalized) ||
          trend.category.toLowerCase().includes(normalized)
      )
    };
  }, [query]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/70 backdrop-blur-md" />
        <Dialog.Content className="glass-panel fixed inset-x-3 top-5 z-50 mx-auto max-w-[430px] rounded-[2rem] p-4">
          <div className="flex items-center gap-2 rounded-full border border-border/80 bg-background/70 px-4">
            <Search className="h-4 w-4 text-primary" />
            <input
              autoFocus
              className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search stories, trends, topics"
              value={query}
            />
            <Dialog.Close asChild>
              <Button aria-label="Close search" size="icon" variant="ghost">
                <X className="h-4 w-4" />
              </Button>
            </Dialog.Close>
          </div>

          <div className="mt-5 grid gap-5">
            <section>
              <p className="mb-2 text-xs font-semibold uppercase text-primary">
                Stories
              </p>
              <div className="grid gap-2">
                {results.articleResults.map((article) => (
                  <Dialog.Close asChild key={article.id}>
                    <Link className="rounded-2xl bg-muted/70 p-4 ring-1 ring-border/70" href={`/story/${article.id}`}>
                      <p className="text-sm font-semibold leading-snug">{article.title}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{article.source}</p>
                    </Link>
                  </Dialog.Close>
                ))}
              </div>
            </section>
            <section>
              <p className="mb-2 text-xs font-semibold uppercase text-primary">
                Trends
              </p>
              <div className="grid gap-2">
                {results.trendResults.map((trend) => (
                  <Dialog.Close asChild key={trend.id}>
                    <Link className="rounded-2xl bg-muted/70 p-4 ring-1 ring-border/70" href="/trending">
                      <p className="text-sm font-semibold">{trend.topic}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{trend.momentum}</p>
                    </Link>
                  </Dialog.Close>
                ))}
              </div>
            </section>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
