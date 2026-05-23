export type SourceCategory =
  | "General"
  | "World"
  | "Politics"
  | "Finance"
  | "Technology"
  | "Crypto"
  | "Sports"
  | "Entertainment";

export type SourceStatus = "active" | "candidate" | "no-official-rss";

export type NewsSource = {
  id: string;
  name: string;
  publisher: string;
  countryCode: string;
  countryName: string;
  scope: "Local" | "International";
  categories: SourceCategory[];
  feedUrl?: string;
  homepageUrl: string;
  status: SourceStatus;
  notes?: string;
};

export const newsSources: NewsSource[] = [
  {
    id: "bbc-top",
    name: "BBC News - Top Stories",
    publisher: "BBC",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "International",
    categories: ["General", "World"],
    feedUrl: "https://feeds.bbci.co.uk/news/rss.xml",
    homepageUrl: "https://www.bbc.com/news",
    status: "active"
  },
  {
    id: "bbc-world",
    name: "BBC News - World",
    publisher: "BBC",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "International",
    categories: ["World", "Politics"],
    feedUrl: "https://feeds.bbci.co.uk/news/world/rss.xml",
    homepageUrl: "https://www.bbc.com/news/world",
    status: "active"
  },
  {
    id: "bbc-business",
    name: "BBC News - Business",
    publisher: "BBC",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "International",
    categories: ["Finance"],
    feedUrl: "https://feeds.bbci.co.uk/news/business/rss.xml",
    homepageUrl: "https://www.bbc.com/news/business",
    status: "active"
  },
  {
    id: "bbc-technology",
    name: "BBC News - Technology",
    publisher: "BBC",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "International",
    categories: ["Technology"],
    feedUrl: "https://feeds.bbci.co.uk/news/technology/rss.xml",
    homepageUrl: "https://www.bbc.com/news/technology",
    status: "active"
  },
  {
    id: "cnn-top",
    name: "CNN - Top Stories",
    publisher: "CNN",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["General", "World", "Politics"],
    feedUrl: "http://rss.cnn.com/rss/cnn_topstories.rss",
    homepageUrl: "https://www.cnn.com",
    status: "active"
  },
  {
    id: "cnn-world",
    name: "CNN - World",
    publisher: "CNN",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["World"],
    feedUrl: "http://rss.cnn.com/rss/cnn_world.rss",
    homepageUrl: "https://www.cnn.com/world",
    status: "active"
  },
  {
    id: "cnn-business",
    name: "CNN - Business",
    publisher: "CNN",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Finance"],
    feedUrl: "http://rss.cnn.com/rss/money_latest.rss",
    homepageUrl: "https://www.cnn.com/business",
    status: "candidate",
    notes: "CNN/Money feed paths have changed over time; keep monitored."
  },
  {
    id: "bloomberg-markets",
    name: "Bloomberg Markets",
    publisher: "Bloomberg",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Finance"],
    feedUrl: "https://feeds.bloomberg.com/markets/news.rss",
    homepageUrl: "https://www.bloomberg.com/markets",
    status: "active"
  },
  {
    id: "bloomberg-technology",
    name: "Bloomberg Technology",
    publisher: "Bloomberg",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Technology", "Finance"],
    feedUrl: "https://feeds.bloomberg.com/technology/news.rss",
    homepageUrl: "https://www.bloomberg.com/technology",
    status: "active"
  },
  {
    id: "cnbc-top",
    name: "CNBC - Top News",
    publisher: "CNBC",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Finance", "General"],
    feedUrl: "https://www.cnbc.com/id/100003114/device/rss/rss.html",
    homepageUrl: "https://www.cnbc.com",
    status: "active"
  },
  {
    id: "cnbc-markets",
    name: "CNBC - Markets",
    publisher: "CNBC",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Finance"],
    feedUrl: "https://www.cnbc.com/id/15839135/device/rss/rss.html",
    homepageUrl: "https://www.cnbc.com/markets/",
    status: "active"
  },
  {
    id: "cnbc-technology",
    name: "CNBC - Technology",
    publisher: "CNBC",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Technology", "Finance"],
    feedUrl: "https://www.cnbc.com/id/19854910/device/rss/rss.html",
    homepageUrl: "https://www.cnbc.com/technology/",
    status: "active"
  },
  {
    id: "techcrunch",
    name: "TechCrunch",
    publisher: "TechCrunch",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Technology"],
    feedUrl: "https://techcrunch.com/feed/",
    homepageUrl: "https://techcrunch.com",
    status: "active"
  },
  {
    id: "techcrunch-startups",
    name: "TechCrunch - Startups",
    publisher: "TechCrunch",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Technology", "Finance"],
    feedUrl: "https://techcrunch.com/category/startups/feed/",
    homepageUrl: "https://techcrunch.com/category/startups/",
    status: "active"
  },
  {
    id: "the-verge",
    name: "The Verge",
    publisher: "The Verge",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Technology"],
    feedUrl: "https://www.theverge.com/rss/index.xml",
    homepageUrl: "https://www.theverge.com",
    status: "active"
  },
  {
    id: "coindesk",
    name: "CoinDesk",
    publisher: "CoinDesk",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Crypto", "Finance"],
    feedUrl: "https://www.coindesk.com/arc/outboundfeeds/rss/",
    homepageUrl: "https://www.coindesk.com",
    status: "active"
  },
  {
    id: "cointelegraph",
    name: "Cointelegraph",
    publisher: "Cointelegraph",
    countryCode: "GLOBAL",
    countryName: "International",
    scope: "International",
    categories: ["Crypto", "Finance"],
    feedUrl: "https://cointelegraph.com/rss",
    homepageUrl: "https://cointelegraph.com",
    status: "active"
  },
  {
    id: "espn-news",
    name: "ESPN - News",
    publisher: "ESPN",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Sports"],
    feedUrl: "https://www.espn.com/espn/rss/news",
    homepageUrl: "https://www.espn.com",
    status: "active"
  },
  {
    id: "espn-nfl",
    name: "ESPN - NFL",
    publisher: "ESPN",
    countryCode: "US",
    countryName: "United States",
    scope: "Local",
    categories: ["Sports"],
    feedUrl: "https://www.espn.com/espn/rss/nfl/news",
    homepageUrl: "https://www.espn.com/nfl/",
    status: "active"
  },
  {
    id: "espn-nba",
    name: "ESPN - NBA",
    publisher: "ESPN",
    countryCode: "US",
    countryName: "United States",
    scope: "Local",
    categories: ["Sports"],
    feedUrl: "https://www.espn.com/espn/rss/nba/news",
    homepageUrl: "https://www.espn.com/nba/",
    status: "active"
  },
  {
    id: "guardian-world",
    name: "The Guardian - World",
    publisher: "The Guardian",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "International",
    categories: ["World", "Politics"],
    feedUrl: "https://www.theguardian.com/world/rss",
    homepageUrl: "https://www.theguardian.com/world",
    status: "active"
  },
  {
    id: "guardian-business",
    name: "The Guardian - Business",
    publisher: "The Guardian",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "International",
    categories: ["Finance"],
    feedUrl: "https://www.theguardian.com/uk/business/rss",
    homepageUrl: "https://www.theguardian.com/uk/business",
    status: "active"
  },
  {
    id: "aljazeera",
    name: "Al Jazeera",
    publisher: "Al Jazeera",
    countryCode: "QA",
    countryName: "Qatar",
    scope: "International",
    categories: ["World", "Politics"],
    feedUrl: "https://www.aljazeera.com/xml/rss/all.xml",
    homepageUrl: "https://www.aljazeera.com",
    status: "active"
  },
  {
    id: "npr-news",
    name: "NPR - News",
    publisher: "NPR",
    countryCode: "US",
    countryName: "United States",
    scope: "Local",
    categories: ["General", "Politics"],
    feedUrl: "https://feeds.npr.org/1001/rss.xml",
    homepageUrl: "https://www.npr.org/sections/news/",
    status: "active"
  },
  {
    id: "npr-world",
    name: "NPR - World",
    publisher: "NPR",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["World"],
    feedUrl: "https://feeds.npr.org/1004/rss.xml",
    homepageUrl: "https://www.npr.org/sections/world/",
    status: "active"
  },
  {
    id: "rappler",
    name: "Rappler",
    publisher: "Rappler",
    countryCode: "PH",
    countryName: "Philippines",
    scope: "Local",
    categories: ["General", "Politics"],
    feedUrl: "https://www.rappler.com/feed/",
    homepageUrl: "https://www.rappler.com",
    status: "active"
  },
  {
    id: "philstar",
    name: "Philstar",
    publisher: "Philstar",
    countryCode: "PH",
    countryName: "Philippines",
    scope: "Local",
    categories: ["General", "Politics"],
    feedUrl: "https://www.philstar.com/rss/headlines",
    homepageUrl: "https://www.philstar.com",
    status: "candidate",
    notes: "Philstar has RSS endpoints, but exact sections should be monitored."
  },
  {
    id: "reuters",
    name: "Reuters",
    publisher: "Reuters",
    countryCode: "GLOBAL",
    countryName: "International",
    scope: "International",
    categories: ["General", "World", "Finance"],
    homepageUrl: "https://www.reuters.com",
    status: "no-official-rss",
    notes: "Reuters no longer exposes a stable public RSS catalog for all sections."
  },
  {
    id: "ap-news",
    name: "AP News",
    publisher: "Associated Press",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["General", "World", "Politics"],
    homepageUrl: "https://apnews.com",
    status: "no-official-rss",
    notes: "AP News public RSS availability is limited; use AP API/licensing later if needed."
  },
  {
    id: "bleacher-report",
    name: "Bleacher Report",
    publisher: "Bleacher Report",
    countryCode: "US",
    countryName: "United States",
    scope: "International",
    categories: ["Sports"],
    homepageUrl: "https://bleacherreport.com",
    status: "no-official-rss",
    notes: "No stable official public RSS feed found; keep ESPN and league feeds for free sports MVP."
  }
];

export const activeRssSources = newsSources.filter(
  (source) => source.status === "active" && source.feedUrl
);

export const sourceCategories = Array.from(
  new Set(newsSources.flatMap((source) => source.categories))
).sort();
