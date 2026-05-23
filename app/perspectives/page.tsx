import { articles } from "@/lib/data";
import { PerspectiveSplitView } from "@/components/perspective-split-view";
import { Badge } from "@/components/ui/badge";

export default function PerspectivesPage() {
  return (
    <div className="space-y-6">
      <header className="glass-panel rounded-[1.75rem] p-4">
        <p className="text-sm font-semibold uppercase text-primary">Compare narratives</p>
        <h1 className="mt-2 text-[1.95rem] font-semibold leading-[1.05] tracking-normal">
          Media coverage beside public reaction.
        </h1>
      </header>

      {articles.map((article) => (
        <section className="space-y-4" key={article.id}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{article.category}</Badge>
            <h2 className="text-lg font-semibold leading-tight">{article.title}</h2>
          </div>
          <PerspectiveSplitView perspectives={article.perspectives} />
        </section>
      ))}
    </div>
  );
}
