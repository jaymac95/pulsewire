import Image from "next/image";
import Link from "next/link";
import { Activity, Flame } from "lucide-react";
import type { Article } from "@/lib/data";
import { savedStoryIds } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { SaveButton } from "@/components/save-button";
import { SentimentIndicator } from "@/components/sentiment-indicator";
import { TopicTag } from "@/components/topic-tag";

export function NewsCard({ article, priority = false }: { article: Article; priority?: boolean }) {
  return (
    <article className="glass-panel overflow-hidden rounded-[1.5rem]">
      <Link href={`/story/${article.id}`} className="block">
        <div className="space-y-4 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl bg-primary/15 text-sm font-semibold text-primary ring-1 ring-primary/25">
                {article.sourceMark}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{article.source}</p>
                <p className="text-xs text-muted-foreground">{article.createdAt}</p>
              </div>
            </div>
            {article.trendingScore > 80 ? (
              <Badge className="gap-1 border-amber/25 bg-amber/10 px-2 text-amber">
                <Flame className="h-3 w-3" />
                Trending
              </Badge>
            ) : null}
          </div>

          <div className="space-y-3">
            <h2 className="text-pretty text-[1.32rem] font-semibold leading-[1.1] tracking-normal">
              {article.title}
            </h2>
            <p className="line-clamp-3 text-[14px] leading-6 text-muted-foreground">
              {article.summary}
            </p>
          </div>
        </div>

        <div className="relative aspect-[4/3] w-full overflow-hidden border-y border-border/80">
          <Image
            alt=""
            className="object-cover opacity-90"
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 640px"
            src={article.heroImage}
          />
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <SentimentIndicator sentiment={article.sentiment} />
            <TopicTag label={article.category} />
            <TopicTag label={article.scope === "International" ? "International" : article.countryName} />
          </div>
          <SaveButton initiallySaved={savedStoryIds.includes(article.id)} />
        </div>

        <div className="rounded-2xl bg-muted/70 p-3.5 ring-1 ring-border/70">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase text-primary">
            <Activity className="h-3.5 w-3.5" />
            Why people react
          </p>
          <p className="mt-2 text-sm leading-6">{article.whyPeopleReact}</p>
        </div>
      </div>
    </article>
  );
}
