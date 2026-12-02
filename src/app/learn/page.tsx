import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const paths = [
  {
    level: "Beginner",
    title: "Start your developer journey",
    description:
      "Foundational paths in HTML, CSS, JavaScript and Git, with guided exercises and mentor support.",
    items: ["HTML & CSS basics", "JavaScript fundamentals", "Git and GitHub", "First project"],
  },
  {
    level: "Intermediate",
    title: "Level up your craft",
    description:
      "Deep dives into frameworks, APIs, testing and version control through real project work.",
    items: ["React and Next.js", "TypeScript", "REST and GraphQL APIs", "Testing"],
  },
  {
    level: "Advanced",
    title: "Master and lead",
    description:
      "Architecture, performance, system design and open-source contribution with peer review.",
    items: ["System design", "Performance", "Architecture", "Open source"],
  },
];

export const metadata = {
  title: "Learn — Dev Connect",
  description: "Learning paths for developers at every level.",
};

export default function LearnPage() {
  return (
    <Container>
      <div className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Learn"
          title="A path for every level"
          description="Structured learning opportunities from first lines of code to advanced engineering."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {paths.map((path) => (
            <Card key={path.level} hover>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                {path.level}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-navy-900">
                {path.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {path.description}
              </p>
              <ul className="mt-4 space-y-1 text-sm text-slate-600">
                {path.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/community" variant="secondary">
            Discuss with the community
          </Button>
        </div>
      </div>
    </Container>
  );
}
