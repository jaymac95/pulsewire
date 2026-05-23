"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { Radio, Sparkles } from "lucide-react";
import { NewsCard } from "@/components/news-card";
import { NewsScopeControl } from "@/components/news-scope-control";
import { TrendingTopicCard } from "@/components/trending-topic-card";
import { articles, trends } from "@/lib/data";
import { useNewsPreferences } from "@/hooks/use-news-preferences";

export default function HomePage() {
  const { scope, setScope, countryCode, setCountryCode } = useNewsPreferences();

  const filteredArticles = useMemo(() => {
    if (scope === "country") {
      return articles.filter((article) => article.countryCode === countryCode);
    }

    if (scope === "international") {
      return articles.filter((article) => article.scope === "International");
    }

    return articles;
  }, [countryCode, scope]);

  return (
    <div className="space-y-5">
      <section className="glass-panel rounded-[1.75rem] p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase text-primary">
          <Radio className="h-3.5 w-3.5" />
          Live intelligence feed
        </div>
        <h1 className="mt-3 text-[2rem] font-semibold leading-[1.03] tracking-normal">
          News signal without the noise.
        </h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Headlines, sentiment, and public reaction compressed into a fast mobile scan.
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-2xl bg-primary/10 p-3 text-primary ring-1 ring-primary/15">
            <p className="text-lg font-semibold">{filteredArticles.length}</p>
            <p>Stories</p>
          </div>
          <div className="rounded-2xl bg-accent/10 p-3 text-accent ring-1 ring-accent/15">
            <p className="text-lg font-semibold">{trends.length}</p>
            <p>Signals</p>
          </div>
          <div className="rounded-2xl bg-positive/10 p-3 text-positive ring-1 ring-positive/15">
            <Sparkles className="mx-auto mb-1 h-4 w-4" />
            <p>AI pulse</p>
          </div>
        </div>
      </section>

      <NewsScopeControl
        countryCode={countryCode}
        onCountryChange={setCountryCode}
        onScopeChange={setScope}
        scope={scope}
      />

      <section className="-mx-3 flex snap-x gap-3 overflow-x-auto px-3 pb-1">
        {trends.slice(0, 4).map((trend) => (
          <div className="min-w-[84%] snap-start" key={trend.id}>
            <TrendingTopicCard trend={trend} />
          </div>
        ))}
      </section>

      <section className="grid gap-4">
        <div className="grid gap-5">
          {filteredArticles.map((article, index) => (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 12 }}
              key={article.id}
              transition={{ delay: index * 0.06 }}
            >
              <NewsCard article={article} priority={index === 0} />
            </motion.div>
          ))}
          {filteredArticles.length === 0 ? (
            <div className="glass-panel rounded-[1.5rem] p-5 text-center">
              <p className="font-semibold">No local stories yet</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Try International or All while PulseWire builds coverage for this country.
              </p>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
