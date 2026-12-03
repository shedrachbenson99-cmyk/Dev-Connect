import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DeveloperVisual } from "@/components/ui/DeveloperVisual";
import { RotatingTagline } from "@/components/ui/RotatingTagline";
import { Wordmark } from "@/components/ui/Wordmark";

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
];

const learningLevels = [
  {
    level: "Beginner",
    title: "Start your developer journey",
    description:
      "Foundational paths in HTML, CSS, JavaScript and Git, with guided exercises and mentor support.",
  },
  {
    level: "Intermediate",
    title: "Level up your craft",
    description:
      "Deep dives into frameworks, APIs, testing and version control through real project work.",
  },
  {
    level: "Advanced",
    title: "Master and lead",
    description:
      "Architecture, performance, system design and open-source contribution with peer review.",
  },
];

const opportunities = [
  {
    title: "Open source contributions",
    description:
      "Find beginner-friendly issues and collaborate on projects that matter.",
  },
  {
    title: "Hackathons and build events",
    description: "Join time-boxed challenges to ship something real with a team.",
  },
  {
    title: "Career and internship leads",
    description:
      "Discover roles, referrals and portfolio feedback from the community.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <Container>
          <div className="py-12 sm:py-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div className="max-w-2xl">
                <div className="animate-logo-entrance">
                  <Wordmark size="md" />
                </div>
                <RotatingTagline />
                <h1 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
                  Where developers connect, learn, and build together.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                  A global developer ecosystem for beginners, intermediate and
                  advanced developers to learn, connect, collaborate and grow.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Button href="/join" variant="primary" size="lg">
                    Join Community
                  </Button>
                  <Button href="/projects" variant="secondary" size="lg">
                    Explore Projects
                  </Button>
                </div>
              </div>
              <div className="lg:pl-6">
                <DeveloperVisual />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Community preview */}
      <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Community"
            title="Real conversations from real developers"
            description="Ask questions, share knowledge and grow alongside developers at every level."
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
                    href="/community"
                    className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    View discussion →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Button href="/community" variant="secondary">
              View all discussions
            </Button>
          </div>
        </Container>
      </section>

      {/* Learning */}
      <section id="learn" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Learn"
            title="A path for every level"
            description="Structured learning opportunities from first lines of code to advanced engineering."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {learningLevels.map((item) => (
              <Card key={item.level} hover>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                  {item.level}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
                <Link
                  href="/learn"
                  className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Explore path →
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Collaboration */}
      <section id="projects" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Collaborate"
                title="Build projects and find your team"
                description="Start something new or join an existing project. Match with developers whose skills complement yours."
              />
              <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-600">
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  Discover projects by stack, difficulty and availability.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  Post your own idea and recruit collaborators.
                </li>
                <li className="flex gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                  Ship together with shared goals and clear ownership.
                </li>
              </ul>
              <div className="mt-8">
                <Button href="/projects" variant="primary">
                  Browse Projects
                </Button>
              </div>
            </div>
            <Card className="bg-slate-50">
              <div className="space-y-4">
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Project
                  </p>
                  <p className="mt-1 font-semibold text-navy-900">
                    Community Analytics Dashboard
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Next.js, Tailwind, TypeScript
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Looking for
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Frontend developer comfortable with charts and data viz.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Open to contributors · 2 of 4 roles filled
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Mentorship */}
      <section id="mentorship" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Mentorship"
                title="Learn from experienced developers"
                description="Pair with mentors who have shipped real products. Get code reviews, career guidance and honest feedback."
              />
              <div className="mt-8">
                <Button href="/community" variant="secondary">
                  Find a mentor
                </Button>
              </div>
            </div>
            <Card>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                    M
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      Mentor session
                    </p>
                    <p className="text-sm text-slate-600">
                      Weekly 30-minute pairing on your project with actionable
                      next steps.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
                    R
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy-900">
                      Code review
                    </p>
                    <p className="text-sm text-slate-600">
                      Thoughtful feedback on pull requests from experienced
                      reviewers.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Opportunities */}
      <section id="opportunities" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="Opportunities"
            title="Developer opportunities worth your time"
            description="Curated chances to contribute, compete and advance your career."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {opportunities.map((item) => (
              <Card key={item.title} hover>
                <h3 className="text-lg font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
                <Link
                  href="/explore"
                  className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Learn more →
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <Container>
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Ready to grow as a developer?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-navy-700">
              Join a community of developers learning, building and growing
              together.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/join" variant="primary" size="lg">
                Join Community
              </Button>
              <Button href="/signin" variant="secondary" size="lg">
                Sign In
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
