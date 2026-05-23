export type PipelineStage = {
  name: string;
  description: string;
  cached: boolean;
};

export const ingestionPipeline: PipelineStage[] = [
  {
    name: "Ingest stories",
    description: "Collect RSS, NewsAPI, and GNews items into a normalized article queue.",
    cached: false
  },
  {
    name: "Cluster topics",
    description: "Group duplicate and related stories before analysis runs.",
    cached: true
  },
  {
    name: "Pull reactions",
    description: "Collect Reddit discussion summaries and future social signals.",
    cached: true
  },
  {
    name: "Analyze sentiment",
    description: "Run AI summaries, sentiment, and why-people-react extraction offline.",
    cached: true
  },
  {
    name: "Serve optimized feed",
    description: "Expose stable preprocessed records through fast API routes.",
    cached: true
  }
];
