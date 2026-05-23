import { XMLParser } from "fast-xml-parser";
import { NextRequest, NextResponse } from "next/server";
import { activeRssSources, type NewsSource, type SourceCategory } from "@/lib/sources";

type RssItem = {
  title?: string;
  link?: string;
  guid?: string | { "#text"?: string };
  pubDate?: string;
  isoDate?: string;
  description?: string;
  category?: string | string[];
  enclosure?: { "@_url"?: string };
  "media:content"?: { "@_url"?: string };
  "media:thumbnail"?: { "@_url"?: string };
};

type NormalizedRssArticle = {
  id: string;
  title: string;
  source: string;
  publisher: string;
  url: string;
  summary: string;
  publishedAt: string | null;
  heroImage: string | null;
  category: SourceCategory;
  countryCode: string;
  countryName: string;
  scope: NewsSource["scope"];
  feedUrl: string;
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text"
});

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const limit = Number(searchParams.get("limit") ?? "8");
  const category = searchParams.get("category") as SourceCategory | null;
  const country = searchParams.get("country");
  const scope = searchParams.get("scope") as NewsSource["scope"] | null;

  const selectedSources = activeRssSources
    .filter((source) => !category || source.categories.includes(category))
    .filter((source) => !country || source.countryCode === country || source.countryCode === "GLOBAL")
    .filter((source) => !scope || source.scope === scope)
    .slice(0, Math.max(1, Math.min(limit, 12)));

  const settled = await Promise.allSettled(selectedSources.map(fetchSource));
  const articles = settled.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
  const errors = settled.flatMap((result, index) =>
    result.status === "rejected"
      ? [{ source: selectedSources[index].name, reason: String(result.reason) }]
      : []
  );

  return NextResponse.json({
    fetchedSources: selectedSources.length,
    articleCandidates: articles.length,
    articles,
    errors
  });
}

async function fetchSource(source: NewsSource): Promise<NormalizedRssArticle[]> {
  if (!source.feedUrl) {
    return [];
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(source.feedUrl, {
      headers: {
        "user-agent": "PulseWire RSS ingestion preview"
      },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    const xml = await response.text();
    const parsed = parser.parse(xml);
    const channel = parsed.rss?.channel ?? parsed.feed;
    const rawItems = ensureArray<RssItem>(channel?.item ?? channel?.entry).slice(0, 5);

    return rawItems
      .map((item) => normalizeItem(item, source))
      .filter((item): item is NormalizedRssArticle => Boolean(item));
  } finally {
    clearTimeout(timeout);
  }
}

function normalizeItem(item: RssItem, source: NewsSource): NormalizedRssArticle | null {
  const title = textValue(item.title);
  const url = textValue(item.link) || textValue(item.guid);

  if (!title || !url) {
    return null;
  }

  const publishedAt = textValue(item.pubDate) || textValue(item.isoDate) || null;
  const summary = stripHtml(textValue(item.description)).slice(0, 240);
  const heroImage =
    item.enclosure?.["@_url"] ??
    item["media:content"]?.["@_url"] ??
    item["media:thumbnail"]?.["@_url"] ??
    null;

  return {
    id: stableId(`${source.id}:${url}`),
    title,
    source: source.name,
    publisher: source.publisher,
    url,
    summary,
    publishedAt,
    heroImage,
    category: source.categories[0],
    countryCode: source.countryCode,
    countryName: source.countryName,
    scope: source.scope,
    feedUrl: source.feedUrl ?? ""
  };
}

function ensureArray<T>(value: T | T[] | undefined): T[] {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}

function textValue(value: unknown): string {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    return value.trim();
  }

  if (typeof value === "number") {
    return String(value);
  }

  if (typeof value === "object" && "#text" in value) {
    return String((value as { "#text"?: string })["#text"] ?? "").trim();
  }

  return "";
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

function stableId(value: string) {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }

  return `rss-${Math.abs(hash)}`;
}
