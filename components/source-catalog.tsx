import { CircleCheck, CircleDashed, CircleOff } from "lucide-react";
import { newsSources } from "@/lib/sources";
import { Badge } from "@/components/ui/badge";

const statusMeta = {
  active: {
    label: "RSS ready",
    icon: CircleCheck,
    className: "text-positive"
  },
  candidate: {
    label: "Monitor",
    icon: CircleDashed,
    className: "text-amber"
  },
  "no-official-rss": {
    label: "No RSS",
    icon: CircleOff,
    className: "text-muted-foreground"
  }
};

export function SourceCatalog() {
  return (
    <section className="glass-panel rounded-[2rem] p-5">
      <div>
        <h2 className="font-semibold">Free RSS sources</h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {newsSources.filter((source) => source.status === "active").length} RSS-ready feeds,
          with candidates tracked for later review.
        </p>
      </div>

      <div className="mt-4 grid gap-3">
        {newsSources.map((source) => {
          const meta = statusMeta[source.status];
          const Icon = meta.icon;

          return (
            <article className="rounded-2xl bg-muted/70 p-3 ring-1 ring-border/70" key={source.id}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{source.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {source.countryName} · {source.scope}
                  </p>
                </div>
                <span className={`flex shrink-0 items-center gap-1 text-xs font-medium ${meta.className}`}>
                  <Icon className="h-3.5 w-3.5" />
                  {meta.label}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {source.categories.map((category) => (
                  <Badge className="px-2 py-0.5 text-[11px]" key={category}>
                    {category}
                  </Badge>
                ))}
              </div>
              {source.feedUrl ? (
                <p className="mt-3 truncate text-xs text-muted-foreground">{source.feedUrl}</p>
              ) : source.notes ? (
                <p className="mt-3 text-xs leading-5 text-muted-foreground">{source.notes}</p>
              ) : null}
            </article>
          );
        })}
      </div>
    </section>
  );
}
