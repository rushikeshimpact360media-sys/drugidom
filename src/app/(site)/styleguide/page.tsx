import type { Metadata } from "next";
import { ImagePlaceholder } from "@/components/media/ImagePlaceholder";
import { RenderLabel } from "@/components/media/RenderLabel";
import {
  Button,
  Card,
  Container,
  Divider,
  Eyebrow,
  Heading,
  Prose,
  Section,
  Tag,
  TextLink,
} from "@/components/ui";
import { site } from "@/content/strings";
import { contrastRatio } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const palette = [
  { name: "Heritage brown", token: "heritage", hex: "#30251F", role: "Text, dark sections" },
  { name: "Archive cream", token: "cream", hex: "#F2EBDD", role: "Main background" },
  { name: "Polish red", token: "polish-red", hex: "#8C3035", role: "Accents, primary actions" },
  { name: "Forest green", token: "forest", hex: "#35483D", role: "Secondary dark sections" },
  { name: "Antique gold", token: "gold", hex: "#B69A68", role: "Rules, text on dark only" },
  { name: "Paper", token: "paper", hex: "#FAF6EE", role: "Cards, raised light surfaces" },
  { name: "Muted ink", token: "muted", hex: "#5E5047", role: "Secondary text on light" },
  { name: "Deep gold", token: "gold-deep", hex: "#7A6338", role: "Gold-toned text on light" },
  { name: "Line", token: "line", hex: "#D9CDB8", role: "Hairlines, borders" },
];

const pairs: Array<[string, string, string, string]> = [
  ["Heritage brown", "#30251F", "Archive cream", "#F2EBDD"],
  ["Polish red", "#8C3035", "Archive cream", "#F2EBDD"],
  ["Forest green", "#35483D", "Archive cream", "#F2EBDD"],
  ["Muted ink", "#5E5047", "Archive cream", "#F2EBDD"],
  ["Deep gold", "#7A6338", "Archive cream", "#F2EBDD"],
  ["Archive cream", "#F2EBDD", "Forest green", "#35483D"],
  ["Archive cream", "#F2EBDD", "Polish red", "#8C3035"],
  ["Antique gold", "#B69A68", "Heritage brown", "#30251F"],
  ["Antique gold", "#B69A68", "Forest green", "#35483D"],
  ["Antique gold", "#B69A68", "Archive cream", "#F2EBDD"],
];

function verdict(ratio: number) {
  if (ratio >= 4.5) return { label: "AA text", ok: true };
  if (ratio >= 3) return { label: "Large text and UI only", ok: true };
  return { label: "Decorative only", ok: false };
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div id={id} className="scroll-mt-8 border-t border-line pt-10">
      <Heading level={2} variant="h3" className="mb-8">
        {title}
      </Heading>
      {children}
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main>
      <Section tone="heritage" spacing="md">
        <Container>
          <Eyebrow>Internal reference</Eyebrow>
          <Heading level={1} className="mt-4">
            Design system
          </Heading>
          <p className="mt-6 max-w-2xl text-lead text-cream/85">
            Colours, type and building blocks for the {site.name} website. Every page is built from these
            pieces so the site stays consistent.
          </p>
        </Container>
      </Section>

      <Section tone="cream">
        <Container className="space-y-20">
          <Block id="colour" title="Colour">
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {palette.map((c) => (
                <li key={c.token} className="border border-line bg-paper">
                  <div className="h-24 border-b border-line" style={{ backgroundColor: c.hex }} />
                  <div className="p-4 text-sm">
                    <p className="font-semibold">{c.name}</p>
                    <p className="font-mono text-xs text-muted">
                      {c.hex} · {c.token}
                    </p>
                    <p className="mt-2 text-muted">{c.role}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Heading level={3} variant="h4" className="mt-14 mb-6">
              Contrast (WCAG 2.2)
            </Heading>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-heritage">
                    <th scope="col" className="py-3 pr-4 font-semibold">Sample</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Text on background</th>
                    <th scope="col" className="py-3 pr-4 font-semibold">Ratio</th>
                    <th scope="col" className="py-3 font-semibold">Use</th>
                  </tr>
                </thead>
                <tbody>
                  {pairs.map(([fgName, fg, bgName, bg]) => {
                    const ratio = contrastRatio(fg, bg);
                    const v = verdict(ratio);
                    return (
                      <tr key={fgName + bgName} className="border-b border-line">
                        <td className="py-3 pr-4">
                          <span
                            className="inline-block px-3 py-1 font-serif"
                            style={{ color: fg, backgroundColor: bg }}
                          >
                            Drugi Dom
                          </span>
                        </td>
                        <td className="py-3 pr-4">
                          {fgName} on {bgName}
                        </td>
                        <td className="py-3 pr-4 font-mono">{ratio.toFixed(2)}:1</td>
                        <td className={v.ok ? "py-3" : "py-3 text-polish-red"}>{v.label}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted">
              Antique gold is too light for text on cream, so it is used there only for rules and ornaments.
              Deep gold carries gold-toned text on light backgrounds.
            </p>
          </Block>

          <Block id="type" title="Typography">
            <div className="space-y-10">
              <div>
                <p className="mb-2 text-sm text-muted">Display · Cormorant Garamond</p>
                <p className="font-display text-display font-medium">Drugi Dom</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted">Heading 1 · Cormorant Garamond</p>
                <p className="font-display text-h1 font-medium">Page title</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted">Heading 2 · Cormorant Garamond</p>
                <p className="font-display text-h2 font-medium">Section heading</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted">Heading 3 · Playfair Display</p>
                <p className="font-serif text-h3">Secondary heading</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted">Heading 4 · Playfair Display</p>
                <p className="font-serif text-h4">Card and sub-section title</p>
              </div>
              <div>
                <p className="mb-2 text-sm text-muted">Eyebrow · Inter</p>
                <Eyebrow>Section label</Eyebrow>
              </div>
              <div className="max-w-2xl">
                <p className="mb-2 text-sm text-muted">Lead · Inter</p>
                <p className="text-lead">{site.placeholderText}</p>
              </div>
              <div className="max-w-2xl">
                <p className="mb-2 text-sm text-muted">Body · Inter</p>
                <p>{site.placeholderText}</p>
              </div>
            </div>
          </Block>

          <Block id="prose" title="Long-form text">
            <Prose>
              <p>{site.placeholderText}</p>
              <h3>Sub-heading inside an article</h3>
              <p>
                {site.placeholderText} <a href="#prose">An inline link</a>.
              </p>
              <blockquote>[Placeholder: a sourced quotation, shown with its attribution]</blockquote>
              <ul>
                <li>List item</li>
                <li>List item</li>
              </ul>
            </Prose>
          </Block>

          <Block id="actions" title="Buttons and links">
            <div className="flex flex-wrap items-center gap-4">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="quiet">Quiet</Button>
              <Button disabled>Disabled</Button>
              <TextLink href="#actions" arrow>
                Text link
              </TextLink>
            </div>
          </Block>

          <Block id="labels" title="Tags and image labels">
            <div className="flex flex-wrap items-center gap-3">
              <Tag>Archive</Tag>
              <Tag tone="red">History</Tag>
              <Tag tone="green">Education</Tag>
              <Tag tone="proposal">Proposed plan</Tag>
              <RenderLabel kind="render" />
              <RenderLabel kind="photograph" />
            </div>
            <p className="mt-4 max-w-2xl text-sm text-muted">
              The dashed proposal tag marks museum plans so they are never confused with confirmed history.
              Construction images always carry a render or photograph label.
            </p>
          </Block>

          <Block id="dividers" title="Dividers">
            <div className="space-y-8">
              <Divider />
              <Divider ornament className="max-w-md" />
            </div>
          </Block>

          <Block id="cards" title="Cards and image placeholders">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <Card
                  key={n}
                  href="#cards"
                  eyebrow="Category"
                  title={`Card title ${n}`}
                  media={<ImagePlaceholder ratio="4/3" />}
                  meta="Date · Source"
                >
                  {site.placeholderText}
                </Card>
              ))}
            </div>
            <div className="relative mt-10">
              <ImagePlaceholder ratio="21/9" label="Full-width image to be supplied" />
              <RenderLabel kind="render" className="absolute top-4 left-4" />
            </div>
          </Block>
        </Container>
      </Section>

      <Section tone="forest">
        <Container>
          <Eyebrow>Dark section · forest</Eyebrow>
          <Heading level={2} className="mt-4">
            Heading on forest green
          </Heading>
          <p className="mt-6 max-w-2xl text-cream/85">{site.placeholderText}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <TextLink href="#top" arrow>
              Text link
            </TextLink>
          </div>
        </Container>
      </Section>

      <Section tone="heritage">
        <Container>
          <Eyebrow>Dark section · heritage</Eyebrow>
          <Heading level={2} className="mt-4">
            Heading on heritage brown
          </Heading>
          <Divider ornament className="my-8 max-w-md" />
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="secondary">Secondary</Button>
            <TextLink href="#top" arrow>
              Text link
            </TextLink>
          </div>
        </Container>
      </Section>
    </main>
  );
}
