export type Sentiment = "Positive" | "Negative" | "Neutral" | "Divided";
export type Momentum =
  | "Weak Signal"
  | "Rising Fast"
  | "Mainstream"
  | "Peak Discussion"
  | "Cooling Down";

export type Perspective = {
  source: string;
  type: "Media" | "Public";
  headline: string;
  summary: string;
  sentiment: Sentiment;
};

export type Article = {
  id: string;
  title: string;
  source: string;
  sourceMark: string;
  url: string;
  summary: string;
  heroImage: string;
  category: string;
  countryCode: string;
  countryName: string;
  scope: "Local" | "International";
  sentiment: Sentiment;
  trendingScore: number;
  createdAt: string;
  whyPeopleReact: string;
  pulseSummary: string;
  discussionPoints: string[];
  emotionalBreakdown: { label: string; value: number; sentiment: Sentiment }[];
  whyTrending: string[];
  perspectives: Perspective[];
};

export type Trend = {
  id: string;
  topic: string;
  category: string;
  momentum: Momentum;
  sentiment: Sentiment;
  discussionVolume: string;
  storyCount: number;
  summary: string;
};

export const countries = [
  { code: "US", name: "United States" },
  { code: "PH", name: "Philippines" },
  { code: "GB", name: "United Kingdom" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" }
];

export const articles: Article[] = [
  {
    id: "ai-chip-supply",
    title: "Chip suppliers race to meet new demand from smaller AI labs",
    source: "Reuters",
    sourceMark: "R",
    url: "#",
    summary:
      "AI infrastructure demand is spreading beyond the largest cloud providers as startups reserve capacity earlier. Suppliers are expanding packaging and memory partnerships to prevent another shortage cycle.",
    heroImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    category: "Technology",
    countryCode: "GLOBAL",
    countryName: "International",
    scope: "International",
    sentiment: "Positive",
    trendingScore: 91,
    createdAt: "18m ago",
    whyPeopleReact:
      "Reactions focus on whether smaller companies can compete for compute without being priced out.",
    pulseSummary:
      "Most public discussion is optimistic about broader AI access, but skeptical about cost and supply concentration.",
    discussionPoints: [
      "Startups are reserving compute earlier than last year",
      "Memory packaging remains the bottleneck",
      "Developers worry about another round of higher API prices"
    ],
    emotionalBreakdown: [
      { label: "Optimism", value: 46, sentiment: "Positive" },
      { label: "Concern", value: 34, sentiment: "Negative" },
      { label: "Debate", value: 20, sentiment: "Divided" }
    ],
    whyTrending: [
      "AI funding announcements accelerated this week",
      "New chip allocation deals mention startups directly",
      "Investors are watching infrastructure margins"
    ],
    perspectives: [
      {
        source: "Reuters",
        type: "Media",
        headline: "Chip vendors expand capacity for non-hyperscale AI buyers",
        summary:
          "Focuses on supply contracts, packaging capacity, and near-term demand forecasts.",
        sentiment: "Positive"
      },
      {
        source: "Bloomberg",
        type: "Media",
        headline: "AI compute market broadens as startups chase dedicated clusters",
        summary:
          "Frames the story around capital intensity and the next phase of infrastructure competition.",
        sentiment: "Neutral"
      },
      {
        source: "Reddit",
        type: "Public",
        headline: "Developers ask whether cheaper inference will actually arrive",
        summary:
          "Common comments praise more supply but question if savings will reach builders.",
        sentiment: "Divided"
      },
      {
        source: "X",
        type: "Public",
        headline: "Founders celebrate access while analysts warn about margins",
        summary:
          "Short reactions split between excitement for startups and concern over overheating demand.",
        sentiment: "Divided"
      }
    ]
  },
  {
    id: "food-prices",
    title: "Grocery chains face pressure as shoppers push back on price increases",
    source: "AP",
    sourceMark: "A",
    url: "#",
    summary:
      "Retailers are slowing price increases on staple goods after months of consumer frustration. Analysts say discounting may widen as shoppers keep trading down.",
    heroImage:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80",
    category: "Finance",
    countryCode: "US",
    countryName: "United States",
    scope: "Local",
    sentiment: "Negative",
    trendingScore: 86,
    createdAt: "42m ago",
    whyPeopleReact:
      "Users are criticizing rising prices, smaller packages, and poor communication from major chains.",
    pulseSummary:
      "Public reaction is sharply negative, with most discussion centered on affordability and trust.",
    discussionPoints: [
      "Shoppers report switching stores for staples",
      "Shrinkflation remains a frequent complaint",
      "Investors are watching margin pressure"
    ],
    emotionalBreakdown: [
      { label: "Frustration", value: 58, sentiment: "Negative" },
      { label: "Fatigue", value: 25, sentiment: "Negative" },
      { label: "Relief", value: 17, sentiment: "Positive" }
    ],
    whyTrending: [
      "Food costs remain a household pain point",
      "Retail earnings mentioned cautious shoppers",
      "Several viral posts compared package sizes"
    ],
    perspectives: [
      {
        source: "AP",
        type: "Media",
        headline: "Grocers slow price hikes as consumers seek cheaper baskets",
        summary:
          "Emphasizes household budgets and retailers' attempts to rebuild trust.",
        sentiment: "Negative"
      },
      {
        source: "CNBC",
        type: "Media",
        headline: "Retail margins face test as discounting returns",
        summary:
          "Looks at earnings impact and competition between national chains and discounters.",
        sentiment: "Neutral"
      },
      {
        source: "Reddit",
        type: "Public",
        headline: "Shoppers share receipts and accuse brands of shrinkflation",
        summary:
          "Threads focus on everyday staples, weekly budgets, and frustration with opaque pricing.",
        sentiment: "Negative"
      },
      {
        source: "X",
        type: "Public",
        headline: "Price comparison posts spread quickly across local feeds",
        summary:
          "Reaction is emotional and personal, especially around family grocery spending.",
        sentiment: "Negative"
      }
    ]
  },
  {
    id: "studio-streaming",
    title: "Major studio shifts more releases back to theaters before streaming",
    source: "Variety",
    sourceMark: "V",
    url: "#",
    summary:
      "A leading studio is widening theatrical windows after a run of strong box office returns. Streaming subscribers may wait longer for new films, but exhibitors welcomed the move.",
    heroImage:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    category: "Entertainment",
    countryCode: "US",
    countryName: "United States",
    scope: "Local",
    sentiment: "Divided",
    trendingScore: 74,
    createdAt: "1h ago",
    whyPeopleReact:
      "Fans are split between wanting better theater experiences and faster at-home releases.",
    pulseSummary:
      "The public conversation is divided between cinema loyalists and subscribers tired of fragmented platforms.",
    discussionPoints: [
      "Movie fans welcome exclusive theatrical runs",
      "Subscribers object to longer waits",
      "Analysts see a shift toward event releases"
    ],
    emotionalBreakdown: [
      { label: "Excitement", value: 39, sentiment: "Positive" },
      { label: "Annoyance", value: 33, sentiment: "Negative" },
      { label: "Curiosity", value: 28, sentiment: "Neutral" }
    ],
    whyTrending: [
      "Several summer films outperformed expectations",
      "Streaming churn remains a concern",
      "Fans are debating the value of subscriptions"
    ],
    perspectives: [
      {
        source: "Variety",
        type: "Media",
        headline: "Studio widens theatrical windows after box office rebound",
        summary:
          "Covers the studio strategy and relationship with theater chains.",
        sentiment: "Positive"
      },
      {
        source: "The Verge",
        type: "Media",
        headline: "Streaming users may wait longer as studios chase event releases",
        summary:
          "Frames the decision as another sign that streaming economics are changing.",
        sentiment: "Neutral"
      },
      {
        source: "Reddit",
        type: "Public",
        headline: "Movie forums cheer theaters but criticize subscription sprawl",
        summary:
          "Comments praise better releases while complaining about paying for multiple services.",
        sentiment: "Divided"
      },
      {
        source: "X",
        type: "Public",
        headline: "Film fans debate whether theaters are worth the price",
        summary:
          "Posts swing between nostalgia for cinema and frustration over ticket costs.",
        sentiment: "Divided"
      }
    ]
  },
  {
    id: "philippines-transit-fares",
    title: "Metro commuters react as transport agencies weigh fare adjustments",
    source: "Philippine Daily Inquirer",
    sourceMark: "I",
    url: "#",
    summary:
      "Transport officials are reviewing fare proposals as fuel and operating costs stay elevated. Commuter groups are asking agencies to balance operator relief with household pressure.",
    heroImage:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80",
    category: "Politics",
    countryCode: "PH",
    countryName: "Philippines",
    scope: "Local",
    sentiment: "Divided",
    trendingScore: 82,
    createdAt: "27m ago",
    whyPeopleReact:
      "Commuters are worried about daily costs, while drivers argue current fares do not cover operations.",
    pulseSummary:
      "Discussion is divided between affordability for riders and income pressure on transport workers.",
    discussionPoints: [
      "Daily commuters want clearer subsidy plans",
      "Operators cite fuel and maintenance costs",
      "Students and workers are sharing weekly budget breakdowns"
    ],
    emotionalBreakdown: [
      { label: "Concern", value: 49, sentiment: "Negative" },
      { label: "Sympathy", value: 29, sentiment: "Positive" },
      { label: "Debate", value: 22, sentiment: "Divided" }
    ],
    whyTrending: [
      "Fare proposals affect daily routes",
      "Commuter groups posted cost comparisons",
      "Transport officials are expected to meet this week"
    ],
    perspectives: [
      {
        source: "Inquirer",
        type: "Media",
        headline: "Transport fare review draws commuter concern",
        summary:
          "Focuses on agencies, commuter groups, and the affordability debate.",
        sentiment: "Divided"
      },
      {
        source: "ABS-CBN",
        type: "Media",
        headline: "Operators seek fare relief as costs remain high",
        summary:
          "Highlights driver income pressure and fuel-related operating costs.",
        sentiment: "Neutral"
      },
      {
        source: "Reddit",
        type: "Public",
        headline: "Commuters compare weekly budgets and route delays",
        summary:
          "Threads center on practical costs, transfer pain, and reliability.",
        sentiment: "Negative"
      },
      {
        source: "X",
        type: "Public",
        headline: "Local posts split between rider costs and driver pay",
        summary:
          "Short reactions show frustration, sympathy, and requests for subsidies.",
        sentiment: "Divided"
      }
    ]
  },
  {
    id: "uk-energy-bills",
    title: "UK households watch energy bills as suppliers adjust winter guidance",
    source: "BBC",
    sourceMark: "B",
    url: "#",
    summary:
      "Energy suppliers are updating household guidance ahead of colder months. Consumer groups say clearer support information is needed before bills rise again.",
    heroImage:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
    category: "Finance",
    countryCode: "GB",
    countryName: "United Kingdom",
    scope: "Local",
    sentiment: "Negative",
    trendingScore: 78,
    createdAt: "54m ago",
    whyPeopleReact:
      "Households are anxious about winter costs and confused by changing supplier guidance.",
    pulseSummary:
      "Public reaction is mostly negative, focused on cost pressure and clarity around support.",
    discussionPoints: [
      "Bill forecasts are being shared widely",
      "Consumer groups want simpler support guidance",
      "Renters are asking how efficiency rules apply"
    ],
    emotionalBreakdown: [
      { label: "Anxiety", value: 54, sentiment: "Negative" },
      { label: "Confusion", value: 30, sentiment: "Divided" },
      { label: "Relief", value: 16, sentiment: "Positive" }
    ],
    whyTrending: [
      "Winter bill estimates are circulating",
      "Suppliers changed customer guidance",
      "Support eligibility remains unclear"
    ],
    perspectives: [
      {
        source: "BBC",
        type: "Media",
        headline: "Energy suppliers update winter bill guidance",
        summary:
          "Explains the supplier changes and consumer group response.",
        sentiment: "Negative"
      },
      {
        source: "Financial Times",
        type: "Media",
        headline: "Household energy costs return as political pressure point",
        summary:
          "Frames energy bills as a cost-of-living and policy issue.",
        sentiment: "Negative"
      },
      {
        source: "Reddit",
        type: "Public",
        headline: "UK users compare expected bills and supplier emails",
        summary:
          "Common reactions ask for clearer math and practical advice.",
        sentiment: "Negative"
      },
      {
        source: "X",
        type: "Public",
        headline: "Posts focus on winter anxiety and support confusion",
        summary:
          "Public sentiment is tense, especially among renters and pensioners.",
        sentiment: "Negative"
      }
    ]
  },
  {
    id: "global-climate-finance",
    title: "Countries negotiate new climate finance framework before summit",
    source: "Financial Times",
    sourceMark: "F",
    url: "#",
    summary:
      "Negotiators are trying to narrow disagreements over a new climate finance framework. Developing economies want firmer commitments, while donors are pushing for broader private funding.",
    heroImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    category: "Politics",
    countryCode: "GLOBAL",
    countryName: "International",
    scope: "International",
    sentiment: "Divided",
    trendingScore: 84,
    createdAt: "1h ago",
    whyPeopleReact:
      "People are debating responsibility, fairness, and whether promised funding will actually arrive.",
    pulseSummary:
      "The reaction is divided between urgency over climate risk and skepticism about summit promises.",
    discussionPoints: [
      "Developing economies want clearer funding guarantees",
      "Donors are emphasizing private capital",
      "Activists question whether prior pledges were met"
    ],
    emotionalBreakdown: [
      { label: "Urgency", value: 45, sentiment: "Negative" },
      { label: "Skepticism", value: 36, sentiment: "Divided" },
      { label: "Hope", value: 19, sentiment: "Positive" }
    ],
    whyTrending: [
      "Summit negotiations are approaching",
      "Finance targets remain disputed",
      "Climate groups are amplifying accountability posts"
    ],
    perspectives: [
      {
        source: "Financial Times",
        type: "Media",
        headline: "Climate finance talks stall over donor commitments",
        summary:
          "Focuses on negotiation details and unresolved funding gaps.",
        sentiment: "Divided"
      },
      {
        source: "Reuters",
        type: "Media",
        headline: "Nations seek compromise on global climate funding",
        summary:
          "Emphasizes diplomatic pressure and upcoming summit deadlines.",
        sentiment: "Neutral"
      },
      {
        source: "Reddit",
        type: "Public",
        headline: "Climate forums ask who pays and who verifies pledges",
        summary:
          "Discussion centers on accountability, fairness, and historic emissions.",
        sentiment: "Divided"
      },
      {
        source: "X",
        type: "Public",
        headline: "Activists push accountability while analysts cite funding gaps",
        summary:
          "Reaction is urgent but skeptical about whether commitments will be enforceable.",
        sentiment: "Divided"
      }
    ]
  }
];

export const trends: Trend[] = [
  {
    id: "ai-infrastructure",
    topic: "AI infrastructure demand",
    category: "Technology",
    momentum: "Rising Fast",
    sentiment: "Positive",
    discussionVolume: "184K",
    storyCount: 28,
    summary: "Compute supply and startup access are driving the conversation."
  },
  {
    id: "grocery-prices",
    topic: "Grocery price pressure",
    category: "Finance",
    momentum: "Mainstream",
    sentiment: "Negative",
    discussionVolume: "392K",
    storyCount: 41,
    summary: "Household budgets and shrinkflation remain the core concerns."
  },
  {
    id: "streaming-windows",
    topic: "Streaming release windows",
    category: "Entertainment",
    momentum: "Weak Signal",
    sentiment: "Divided",
    discussionVolume: "76K",
    storyCount: 13,
    summary: "Fans are split over theater exclusivity and subscription value."
  },
  {
    id: "election-security",
    topic: "Election security funding",
    category: "Politics",
    momentum: "Peak Discussion",
    sentiment: "Divided",
    discussionVolume: "511K",
    storyCount: 54,
    summary: "Policy debate is rising around local budgets and misinformation."
  },
  {
    id: "crypto-etfs",
    topic: "Crypto ETF inflows",
    category: "Crypto",
    momentum: "Cooling Down",
    sentiment: "Neutral",
    discussionVolume: "118K",
    storyCount: 19,
    summary: "Discussion cooled after a volatile start to the week."
  },
  {
    id: "football-rights",
    topic: "Sports media rights",
    category: "Sports",
    momentum: "Rising Fast",
    sentiment: "Neutral",
    discussionVolume: "143K",
    storyCount: 22,
    summary: "Fans are watching where future live games will stream."
  }
];

export const categories = [
  "All",
  "Politics",
  "Finance",
  "Technology",
  "Sports",
  "Entertainment",
  "Crypto"
];

export const savedStoryIds = ["ai-chip-supply", "studio-streaming"];

export function getArticle(id: string) {
  return articles.find((article) => article.id === id);
}
