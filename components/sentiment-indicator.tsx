import { cn } from "@/lib/utils";
import type { Sentiment } from "@/lib/data";

const styles: Record<Sentiment, string> = {
  Positive: "bg-positive/12 text-positive ring-positive/30",
  Negative: "bg-negative/12 text-negative ring-negative/30",
  Neutral: "bg-primary/10 text-primary ring-primary/25",
  Divided: "bg-amber/14 text-amber ring-amber/30"
};

export function SentimentIndicator({
  sentiment,
  compact = false
}: {
  sentiment: Sentiment;
  compact?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium ring-1",
        compact ? "px-2 py-1 text-xs" : "px-3 py-1.5 text-sm",
        styles[sentiment]
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {sentiment}
    </span>
  );
}
