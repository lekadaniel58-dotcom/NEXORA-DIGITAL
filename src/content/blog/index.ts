import { planWebsiteProject } from "./plan-website-project";
import { automationGuide } from "./automation-guide";
import { aiChatbot } from "./ai-chatbot";
import type { Post } from "./types";

/** Add new articles here. Newest first ordering is applied automatically. */
export const posts: Post[] = [planWebsiteProject, automationGuide, aiChatbot].sort((a, b) =>
  b.published.localeCompare(a.published),
);

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export * from "./types";
