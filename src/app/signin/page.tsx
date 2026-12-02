import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = {
  title: "Sign In — Dev Connect",
  description: "Sign in to your Dev Connect account.",
};

export default function SignInPage() {
  return (
    <Container size="narrow">
      <div className="py-12 sm:py-16">
        <SectionHeading
          title="Sign in to Dev Connect"
          description="Authentication is being prepared. In the meantime, explore the community and projects."
          align="center"
        />
        <Card className="mt-8">
          <p className="text-sm leading-6 text-slate-600">
            Account sign-in is not yet available in this foundation release. You
            can still browse discussions, learning paths and projects.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/community" variant="primary">
              Browse community
            </Button>
            <Button href="/join" variant="secondary">
              Join community
            </Button>
          </div>
        </Card>
      </div>
    </Container>
  );
}
