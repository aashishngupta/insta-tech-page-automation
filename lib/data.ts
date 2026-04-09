export type FeedCategory =
  | "AI News"
  | "Funding"
  | "Prompting"
  | "Tool Use-Case"
  | "Concept";

export type FeedItem = {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  category: FeedCategory;
  summary: string;
  whyItMatters: string;
  score: number;
  sourceQuality: "Tier 1" | "Tier 2";
  actionability: "High" | "Medium";
};

export type PostDraft = {
  id: string;
  format: "Single Post" | "Carousel";
  template: string;
  status: "Ready for Review" | "Needs Edit" | "Scheduled";
  hook: string;
  caption: string;
  cta: string;
  eta: string;
  score: number;
};

export const feedItems: FeedItem[] = [
  {
    id: "feed-1",
    title: "Open-weight reasoning models are getting cheaper for teams",
    source: "Hacker News + model release notes",
    publishedAt: "2h ago",
    category: "AI News",
    summary:
      "Several open models are now strong enough for everyday research and workflow automation without enterprise budgets.",
    whyItMatters:
      "This helps your audience understand that AI adoption is becoming accessible, not just for big companies.",
    score: 94,
    sourceQuality: "Tier 1",
    actionability: "High",
  },
  {
    id: "feed-2",
    title: "AI startup raises fresh funding to automate back-office operations",
    source: "TechCrunch",
    publishedAt: "4h ago",
    category: "Funding",
    summary:
      "A new funding round shows investor confidence in AI tools that save time in finance and operations teams.",
    whyItMatters:
      "Funding posts work best when they signal where real-world adoption is moving, not just who raised money.",
    score: 82,
    sourceQuality: "Tier 1",
    actionability: "Medium",
  },
  {
    id: "feed-3",
    title: "Prompt framework that turns vague asks into structured outputs",
    source: "Internal knowledge pipeline",
    publishedAt: "6h ago",
    category: "Prompting",
    summary:
      "A reusable prompt pattern can help people get better outputs for research, content, and learning.",
    whyItMatters:
      "Educational prompt posts are highly saveable and support your brand position as practical, beginner-friendly AI education.",
    score: 91,
    sourceQuality: "Tier 2",
    actionability: "High",
  },
  {
    id: "feed-4",
    title: "New AI tool makes slide creation faster from notes and docs",
    source: "Product Hunt",
    publishedAt: "8h ago",
    category: "Tool Use-Case",
    summary:
      "A newly launched tool focuses on converting messy inputs into polished decks and summaries.",
    whyItMatters:
      "Your audience responds well when a tool is tied to a specific use case rather than generic hype.",
    score: 88,
    sourceQuality: "Tier 2",
    actionability: "High",
  },
  {
    id: "feed-5",
    title: "What AI agents actually are in plain English",
    source: "Editorial evergreen bank",
    publishedAt: "Evergreen",
    category: "Concept",
    summary:
      "A foundational explainer post can clarify the difference between chatbots, workflows, and agents.",
    whyItMatters:
      "Concept explainers keep the feed balanced and make the page feel educational, not just reactive.",
    score: 89,
    sourceQuality: "Tier 2",
    actionability: "High",
  },
];

export const postDrafts: PostDraft[] = [
  {
    id: "draft-1",
    format: "Carousel",
    template: "Premium News Breakdown",
    status: "Ready for Review",
    hook: "AI tools are getting cheaper, and that changes who gets to build.",
    caption:
      "Most people still think powerful AI is only for large companies. That is changing fast. Here is what this shift means in simple terms, and how small teams can benefit first.",
    cta: "Save this if you want more AI explained simply.",
    eta: "Today, 7:30 PM",
    score: 94,
  },
  {
    id: "draft-2",
    format: "Single Post",
    template: "Funding Signal Card",
    status: "Needs Edit",
    hook: "This funding round is less about money and more about where AI work is heading.",
    caption:
      "Funding matters when it tells us what businesses are willing to pay for. This one points toward AI tools that reduce repetitive business work.",
    cta: "Follow for layman-friendly AI breakdowns.",
    eta: "Tomorrow, 11:00 AM",
    score: 82,
  },
  {
    id: "draft-3",
    format: "Carousel",
    template: "Prompt Playbook",
    status: "Scheduled",
    hook: "If your prompts are vague, your answers will be vague too.",
    caption:
      "Try this simple prompt framework to get clearer outputs from AI across research, writing, and planning. The goal is not magic words, but better structure.",
    cta: "Comment 'PROMPTS' if you want more frameworks like this.",
    eta: "Friday, 8:00 PM",
    score: 91,
  },
];

export const metrics = [
  {
    label: "Curated Inputs",
    value: "36",
    note: "Fresh items from feeds and evergreen bank",
  },
  {
    label: "High Priority",
    value: "08",
    note: "Items scoring above 85 and worth posting this week",
  },
  {
    label: "Ready to Publish",
    value: "03",
    note: "Designed posts waiting for your approval",
  },
  {
    label: "Content Mix",
    value: "5 Buckets",
    note: "News, funding, prompts, tools, concepts",
  },
];
