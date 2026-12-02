import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Join Community — Dev Connect",
  description: "Join the Dev Connect developer community.",
};

export default function JoinPage() {
  return (
    <Container size="narrow">
      <div className="py-12 sm:py-16">
        <SectionHeading
          title="Join the Dev Connect community"
          description="Connect with developers worldwide. Membership onboarding is being finalized."
          align="center"
        />
        <Card className="mt-8">
          <p className="text-sm leading-6 text-slate-600">
            Full onboarding with accounts is coming soon. You can start exploring
            discussions, learning paths and projects right now.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/community" variant="primary">
              Explore discussions
            </Button>
            <Button href="/projects" variant="secondary">
              Find a project
            </Button>
          </div>
        </Card>
      </div>
    </Container>
  );
}
