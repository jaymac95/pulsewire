import type { Perspective } from "@/lib/data";
import { SentimentIndicator } from "@/components/sentiment-indicator";

export function PerspectiveCard({ perspective }: { perspective: Perspective }) {
  return (
    <article className="glass-panel min-w-[86%] snap-start rounded-[1.5rem] p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{perspective.source}</p>
          <p className="text-xs text-muted-foreground">{perspective.type}</p>
        </div>
        <SentimentIndicator compact sentiment={perspective.sentiment} />
      </div>
      <h3 className="mt-4 text-lg font-semibold leading-snug">{perspective.headline}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{perspective.summary}</p>
    </article>
  );
}
