import { Button, Container, Divider, Eyebrow, Heading, Section } from "@/components/ui";
import { site } from "@/content/strings";

/** Temporary holding page. The real homepage is built in stage 6. */
export default function HomePage() {
  return (
    <main>
      <Section tone="heritage" spacing="lg" className="min-h-dvh flex items-center">
        <Container width="narrow" className="text-center">
          <Eyebrow>{site.tagline}</Eyebrow>
          <Heading level={1} variant="display" className="mt-6">
            {site.name}
          </Heading>
          <Divider ornament className="mx-auto my-10 max-w-xs" />
          <p className="text-lead text-cream/85">Website in development.</p>
          <div className="mt-10">
            <Button href="/styleguide" variant="secondary">
              View the design system
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
