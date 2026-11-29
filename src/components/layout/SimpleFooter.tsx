import { Container } from "@/components/ui";
import { site } from "@/content/strings";

export function SimpleFooter() {
  return (
    <footer className="border-t border-line">
      <Container width="wide" className="py-6 text-center text-sm text-muted">
        © {site.name}
      </Container>
    </footer>
  );
}
