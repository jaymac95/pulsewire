import { Activity, Newspaper } from "lucide-react";
import type { Trend } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { SentimentIndicator } from "@/components/sentiment-indicator";

export function TrendingTopicCard({ trend }: { trend: Trend }) {
  return (
    <article className="glass-panel rounded-[1.5rem] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <Badge>{trend.category}</Badge>
          <h2 className="text-lg font-semibold leading-tight">{trend.topic}</h2>
          <p className="text-[13px] leading-5 text-muted-foreground">{trend.summary}</p>
        </div>
        <SentimentIndicator compact sentiment={trend.sentiment} />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
        <div className="rounded-2xl bg-muted/70 p-2.5 ring-1 ring-border/70">
          <Activity className="mb-2 h-4 w-4 text-primary" />
          <p className="font-medium">{trend.momentum}</p>
        </div>
        <div className="rounded-2xl bg-muted/70 p-2.5 ring-1 ring-border/70">
          <p className="mb-2 text-xs text-muted-foreground">Volume</p>
          <p className="font-medium">{trend.discussionVolume}</p>
        </div>
        <div className="rounded-2xl bg-muted/70 p-2.5 ring-1 ring-border/70">
          <Newspaper className="mb-2 h-4 w-4 text-primary" />
          <p className="font-medium">{trend.storyCount} stories</p>
        </div>
      </div>
    </article>
  );
}
