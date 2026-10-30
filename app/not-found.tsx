import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="py-24 md:py-36">
      <Container size="narrow">
        <div className="p-8 sm:p-12 bg-surface border border-hairline space-y-6 text-center">
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">
            404 // Page Not Found
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-ink font-normal tracking-tight">
            The requested destination does not exist.
          </h1>
          <p className="text-sm text-ink-muted max-w-md mx-auto font-light leading-relaxed">
            The page or project slug you attempted to reach is either unlisted,
            withheld for confidentiality, or not found.
          </p>
          <div className="pt-4 flex justify-center gap-4">
            <Button href="/" variant="primary">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return Home</span>
            </Button>
            <Button href="/work" variant="secondary">
              <span>View All Projects</span>
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
