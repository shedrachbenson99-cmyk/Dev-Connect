import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const discussions = [
  {
    author: "alex_dev",
    title: "How do you structure a Next.js project for a growing team?",
    excerpt:
      "Looking for a folder structure that scales beyond a single developer. What has worked for you?",
    tags: ["Next.js", "Architecture"],
    time: "2 hours ago",
  },
  {
    author: "priya_codes",
    title: "Best way to learn TypeScript as a JavaScript developer?",
    excerpt:
      "I know JS well but generics and utility types still confuse me. Any resource recommendations?",
    tags: ["TypeScript", "Learning"],
    time: "5 hours ago",
  },
  {
    author: "marcus_builds",
    title: "Seeking frontend teammate for an open-source dashboard",
    excerpt:
      "Building a community analytics dashboard. Need someone comfortable with Tailwind and charts.",
    tags: ["Collaboration", "Open Source"],
    time: "1 day ago",
  },
  {
    author: "sara_codes",
    title: "Code review etiquette: how much feedback is too much?",
    excerpt:
      "Trying to balance thoroughness with not overwhelming contributors. Curious about your approach.",
    tags: ["Code Review", "Culture"],
    time: "2 days ago",
  },
];

export const metadata = {
  title: "Community — Dev Connect",
  description: "Developer discussions, questions and knowledge sharing.",
};

export default function CommunityPage() {
  return (
    <Container>
      <div className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Community"
          title="Developer discussions"
          description="Ask questions, share knowledge and learn from developers at every level."
        />
        <div className="mt-10 grid gap-4">
          {discussions.map((thread) => (
            <Card key={thread.title} hover>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-slate-700">
                      @{thread.author}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{thread.time}</span>
                  </div>
                  <h3 className="mt-1 text-base font-semibold text-navy-900">
                    {thread.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {thread.excerpt}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {thread.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href="/join"
                  className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Join to reply →
                </Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Button href="/join" variant="primary">
            Join the community
          </Button>
        </div>
      </div>
    </Container>
  );
}
