import { NewsCard } from "@/components/news-card";
import { articles, savedStoryIds } from "@/lib/data";

export default function SavedPage() {
  const savedStories = articles.filter((article) => savedStoryIds.includes(article.id));

  return (
    <div className="space-y-5">
      <header className="glass-panel rounded-[1.75rem] p-4">
        <p className="text-sm font-semibold uppercase text-primary">Bookmarks</p>
        <h1 className="mt-2 text-[1.95rem] font-semibold leading-[1.05] tracking-normal">
          Saved stories
        </h1>
      </header>

      <div className="grid gap-5">
        {savedStories.map((article) => (
          <NewsCard article={article} key={article.id} />
        ))}
      </div>
    </div>
  );
}
