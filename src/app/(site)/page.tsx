import type { Metadata } from "next";
import Image from "next/image";
import { Button, Container, Divider, Eyebrow, Heading } from "@/components/ui";
import { site } from "@/content/strings";
import archivalPrint from "../../../public/images/drugi-dom-valivade-kolhapur.webp";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ${site.tagline}` },
  description: "The Drugi Dom website is under construction. Please visit again soon.",
};

/** Temporary landing page while the full website is being built. */
export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col bg-print text-heritage">
      <header>
        <Container width="wide" className="flex items-center justify-between py-6">
          <p className="font-display text-2xl font-medium tracking-wide">{site.name}</p>
          <p className="text-eyebrow font-semibold uppercase tracking-[0.22em] text-gold-deep">{site.tagline}</p>
        </Container>
      </header>

      <main className="flex-1">
        <Container width="wide" className="px-0 sm:px-6 lg:px-10">
          <figure className="animate-[fade-in_1.2s_var(--ease-museum)_both] overflow-hidden">
            <Image
              src={archivalPrint}
              alt="Archival photograph inscribed “Drugi Dom Valivade – Kolhapur”: a group of young people in uniform stand in a row in front of a long tiled-roof building, each carrying a wooden chair or stool on their head."
              priority
              placeholder="blur"
              sizes="(min-width: 1440px) 1360px, 100vw"
              className="-ml-[9%] h-auto w-[118%] max-w-none sm:ml-0 sm:w-full"
            />
          </figure>
        </Container>

        <Container width="narrow" className="py-14 text-center md:py-20">
          <Eyebrow>{site.name}</Eyebrow>
          <Heading level={1} className="mt-5">
            Our website is under construction
          </Heading>
          <Divider ornament className="mx-auto my-10 max-w-xs" />
          <p className="text-lead text-muted">
            We are preparing a new online home for Drugi Dom. Please visit again soon.
          </p>
          <div className="mt-10">
            <Button href={site.contactHref}>{site.contactLabel}</Button>
          </div>
        </Container>
      </main>

      <footer className="border-t border-line">
        <Container width="wide" className="py-6 text-center text-sm text-muted">
          © {site.name}
        </Container>
      </footer>
    </div>
  );
}
