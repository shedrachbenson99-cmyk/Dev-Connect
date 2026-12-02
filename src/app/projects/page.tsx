import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const projects = [
  {
    title: "Community Analytics Dashboard",
    stack: "Next.js, TypeScript, Tailwind",
    description: "A dashboard for tracking community activity and contributions.",
    roles: "Frontend, Data viz",
  },
  {
    title: "Open Source Docs Portal",
    stack: "React, MDX, Node",
    description: "A documentation site for community-maintained projects.",
    roles: "Frontend, Content",
  },
  {
    title: "Mentor Matching Tool",
    stack: "Next.js, Prisma",
    description: "Match mentors and mentees based on skills and goals.",
    roles: "Full-stack, Design",
  },
];

export const metadata = {
  title: "Projects — Dev Connect",
  description: "Collaborative projects and teammate matching.",
};

export default function ProjectsPage() {
  return (
    <Container>
      <div className="py-12 sm:py-16">
        <SectionHeading
          eyebrow="Projects"
          title="Build something together"
          description="Discover open projects or post your own idea and recruit collaborators."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} hover>
              <h3 className="text-lg font-semibold text-navy-900">
                {project.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-blue-600">
                {project.stack}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {project.description}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                Looking for: {project.roles}
              </p>
              <Link
                href="/join"
                className="mt-4 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Express interest →
              </Link>
            </Card>
          ))}
        </div>
        <div className="mt-10">
          <Button href="/join" variant="primary">
            Start a project
          </Button>
        </div>
      </div>
    </Container>
  );
}
