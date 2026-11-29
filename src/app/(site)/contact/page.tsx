import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { SimpleFooter } from "@/components/layout/SimpleFooter";
import { SimpleHeader } from "@/components/layout/SimpleHeader";
import { Container, Divider, Eyebrow, Heading } from "@/components/ui";
import { site } from "@/content/strings";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Send a message to ${site.name}.`,
};

export default function ContactPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-print text-heritage">
      <SimpleHeader />
      <main className="flex-1">
        <Container width="narrow" className="py-12 md:py-20">
          <div className="text-center">
            <Eyebrow>{site.name}</Eyebrow>
            <Heading level={1} className="mt-5">
              Contact us
            </Heading>
            <Divider ornament className="mx-auto my-10 max-w-xs" />
            <p className="text-lead text-muted">Send us a message and we will get back to you.</p>
          </div>
          <div className="mt-12">
            <ContactForm />
          </div>
        </Container>
      </main>
      <SimpleFooter />
    </div>
  );
}
