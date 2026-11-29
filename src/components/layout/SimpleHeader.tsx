import Link from "next/link";
import { Container } from "@/components/ui";
import { site } from "@/content/strings";

/** Minimal header used while the site is under construction. */
export function SimpleHeader() {
  return (
    <header>
      <Container width="wide" className="flex items-center justify-between py-6">
        <Link href="/" className="font-display text-2xl font-medium tracking-wide">
          {site.name}
        </Link>
        <p className="text-eyebrow font-semibold uppercase tracking-[0.22em] text-gold-deep">{site.tagline}</p>
      </Container>
    </header>
  );
}
