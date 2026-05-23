import type { Perspective } from "@/lib/data";
import { PerspectiveCard } from "@/components/perspective-card";

export function PerspectiveSplitView({ perspectives }: { perspectives: Perspective[] }) {
  const media = perspectives.filter((item) => item.type === "Media");
  const publicReactions = perspectives.filter((item) => item.type === "Public");

  return (
    <div className="grid gap-4">
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase text-muted-foreground">
          Traditional media
        </h2>
        <div className="flex snap-x gap-3 overflow-x-auto pb-2">
          {media.map((item) => (
            <PerspectiveCard key={`${item.source}-${item.headline}`} perspective={item} />
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase text-muted-foreground">
          Public reactions
        </h2>
        <div className="flex snap-x gap-3 overflow-x-auto pb-2">
          {publicReactions.map((item) => (
            <PerspectiveCard key={`${item.source}-${item.headline}`} perspective={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
