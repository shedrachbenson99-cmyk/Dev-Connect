import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const topics = [
  { title: "Web Development", description: "Frontend, backend and full-stack paths." },
  { title: "TypeScript", description: "Type safety, generics and tooling." },
  { title: "Open Source", description: "Contributing and maintaining projects." },
  { title: "Career Growth", description: "Portfolios, interviews and mentorship." },
  { title: "System Design", description: "Architecture and scalability concepts." },
  { title: "DevOps", description: "CI/CD, containers and deployment." },
];

export const metadata = {
  title: "Explore — Dev Connect",
  description: "Explore topics, stacks and community activity.",
};

export default function ExplorePage() {
  return (
    <Container>
      <div className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Explore"
          title="Discover what developers are building"
          description="Browse topics, stacks and conversations across the community."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <Card key={topic.title} hover>
              <h3 className="text-lg font-semibold text-navy-900">
                {topic.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {topic.description}
              </p>
              <Link
                href="/community"
                className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Browse discussions →
              </Link>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/projects" variant="secondary">
            View projects
          </Button>
        </div>
      </div>
    </Container>
  );
}
