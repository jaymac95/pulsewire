import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Cpu, Zap } from "lucide-react";
import { PerspectiveSplitView } from "@/components/perspective-split-view";
import { SaveButton } from "@/components/save-button";
import { SentimentIndicator } from "@/components/sentiment-indicator";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getArticle, savedStoryIds } from "@/lib/data";

export default async function StoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = getArticle(id);

  if (!article) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <Button asChild size="sm" variant="ghost">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          Home
        </Link>
      </Button>

      <header className="space-y-4">
        <div className="glass-panel flex items-center justify-between gap-4 rounded-[1.5rem] p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/15 text-sm font-semibold text-primary ring-1 ring-primary/25">
              {article.sourceMark}
            </div>
            <div>
              <p className="text-sm font-semibold">{article.source}</p>
              <p className="text-xs text-muted-foreground">{article.createdAt}</p>
            </div>
          </div>
          <SaveButton initiallySaved={savedStoryIds.includes(article.id)} />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Badge>{article.category}</Badge>
            <SentimentIndicator compact sentiment={article.sentiment} />
          </div>
          <h1 className="text-pretty text-[2rem] font-semibold leading-[1.05] tracking-normal">
            {article.title}
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            {article.summary}
          </p>
        </div>

        <div className="-mx-3 relative aspect-[4/3] overflow-hidden border-y border-border/80">
          <Image
            alt=""
            className="object-cover opacity-90"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 900px"
            src={article.heroImage}
          />
        </div>
      </header>

      <section className="glass-panel rounded-[1.5rem] p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold uppercase text-primary">
              <Cpu className="h-3.5 w-3.5" />
              Public Pulse
            </p>
            <h2 className="mt-1 text-xl font-semibold">How people feel</h2>
          </div>
          <SentimentIndicator sentiment={article.sentiment} />
        </div>

        <p className="mt-4 text-base leading-7 text-muted-foreground">{article.pulseSummary}</p>

        <div className="mt-5 grid gap-3">
          {article.emotionalBreakdown.map((item) => (
            <div className="rounded-2xl bg-muted/70 p-4 ring-1 ring-border/70" key={item.label}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{item.label}</span>
                <span className="text-muted-foreground">{item.value}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        <div className="glass-panel rounded-[1.5rem] p-4">
          <h2 className="text-xl font-semibold">Why people react</h2>
          <p className="mt-3 leading-7 text-muted-foreground">{article.whyPeopleReact}</p>
          <div className="mt-4 grid gap-2">
            {article.discussionPoints.map((point) => (
              <div className="rounded-2xl bg-muted/70 p-3 text-sm ring-1 ring-border/70" key={point}>
                {point}
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-[1.5rem] p-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold">
            <Zap className="h-5 w-5 text-primary" />
            Why this is trending
          </h2>
          <div className="mt-4 grid gap-2">
            {article.whyTrending.map((reason) => (
              <div className="rounded-2xl bg-muted/70 p-3 text-sm ring-1 ring-border/70" key={reason}>
                {reason}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-sm font-semibold uppercase text-primary">
            Different perspectives
          </p>
          <h2 className="mt-1 text-2xl font-semibold">Media vs public reaction</h2>
        </div>
        <PerspectiveSplitView perspectives={article.perspectives} />
      </section>
    </article>
  );
}
