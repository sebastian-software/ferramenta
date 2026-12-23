import type { ArdoMetaDescriptor, ArdoMetaFunction } from "ardo/runtime";

import {
  MonoAction,
  MonoActions,
  MonoApplications,
  MonoChapter,
  MonoCodePair,
  MonoDiagram,
  MonoDisclosure,
  MonoEngineCatalog,
  MonoExampleSwitch,
  MonoFamilyShowcase,
  MonoFinaleBand,
  MonoMagazine,
  MonoRenderedCode,
  MonoSpread,
  MonoSyntax,
  MonoWorkshop,
  RegistryFacts,
} from "ferramenta-family/monografie";
import { portraits } from "ferramenta-family/photography/family";
import { displayName, familyTiers, toolHref, WORKSHOP } from "ferramenta-family/registry";
import examples from "virtual:examples";

import registryStats from "../data/registry-stats.json";
import mermaidExample from "../data/review.mmd";
import { SITE_DESCRIPTION } from "../site-metadata";

export const handle = { layout: "bare" };
export const meta: ArdoMetaFunction = (): ArdoMetaDescriptor[] => [
  { title: "Ferramenta — Rust-native engines" },
  { name: "description", content: SITE_DESCRIPTION },
  { property: "og:title", content: "Ferramenta — Rust-native engines" },
  { property: "og:description", content: SITE_DESCRIPTION },
  { property: "og:type", content: "website" },
  { property: "og:url", content: "https://ferramenta.dev/" },
  { property: "og:image", content: "https://ferramenta.dev/social.png" },
  { name: "twitter:card", content: "summary_large_image" },
  { tagName: "link", rel: "canonical", href: "https://ferramenta.dev/" },
];

function engine(name: string) {
  const tool = familyTiers().engines.find((item) => item.name === name);
  if (!tool) throw new Error(`Missing example engine: ${name}`);
  return tool;
}

function Approach() {
  const note = engine("ferroni").editorial?.notes[0];
  return (
    <MonoChapter
      id="approach"
      label="The approach"
      tone="sheet"
      title="A small change can recolor a whole file."
      lead="Think of a code editor. If a pattern misses the end of a comment, the next hundred lines can turn gray. Your users notice the color. The fix may be buried in a regular expression."
    >
      <MonoSpread>
        <div>
          We start with the behavior people already rely on. We check each engine against the
          original implementation or a format’s conformance tests, then document where the results
          differ.
          <MonoDisclosure summary="Why build in Rust?">
            <p>
              Rust gives us native code and explicit ownership of memory. Your application can call
              the engine without bringing along a garbage collector. We favor safe Rust and document
              the exceptions.
            </p>
          </MonoDisclosure>
          {note && (
            <MonoDisclosure summary="How do you trace a failed match?">
              <p>
                {note.body} <a href={note.href}>Read the decision&nbsp;↗</a>
              </p>
            </MonoDisclosure>
          )}
        </div>
        <MonoExampleSwitch
          label="Compare comment endings"
          examples={[
            {
              label: "One missing slash",
              value: "missing",
              content: (
                <pre>
                  <MonoSyntax html={examples.missing} />
                </pre>
              ),
            },
            {
              label: "Comment closed",
              value: "closed",
              content: (
                <pre>
                  <MonoSyntax html={examples.closed} />
                </pre>
              ),
            },
          ]}
        />
      </MonoSpread>
    </MonoChapter>
  );
}

function DiagramExample() {
  const tool = engine("ferrigura");
  return (
    <MonoChapter
      id="mermaid-example"
      label="A working example"
      tone="steel"
      title="Draw the review in three lines."
      lead={
        <>
          Every draft gets a review. Some go straight to publication. Others go back to the author.
          Keep the diagram in the same file as your writing guidelines and you can review changes to
          both together.
          <p>
            {displayName(tool)} · {tool.job}
          </p>
          <a href={toolHref(tool)}>Explore {displayName(tool)}&nbsp;↗</a>
        </>
      }
    >
      <MonoCodePair>
        <MonoRenderedCode caption="Mermaid source" html={mermaidExample.foundry.html} />
        <MonoDiagram
          caption="Rendered SVG"
          label="After review, publish the draft or revise it."
          svg={mermaidExample.foundry.svg}
        />
      </MonoCodePair>
    </MonoChapter>
  );
}

export default function HomePage() {
  return (
    <RegistryFacts snapshot={registryStats.tools} snapshotGeneratedAt={registryStats.generatedAt}>
      <MonoMagazine>
        <MonoFamilyShowcase photos={portraits} />
        <Approach />
        <MonoChapter
          id="engines"
          label="The catalog"
          title="What are you building?"
          lead="Open a tool to see what it handles, how we check it and where it fits. Each one works on its own."
        >
          <MonoEngineCatalog collapsible />
        </MonoChapter>
        <DiagramExample />
        <MonoFinaleBand>
          <MonoChapter
            id="applications"
            label="Applications"
            title="Out in the world."
            lead="Follow a sentence through translation, give coding agents the same instructions or publish a documentation site. These applications come from the same workshop. Each has its own home."
          >
            <MonoApplications />
          </MonoChapter>
          <MonoChapter
            id="workshop"
            label="The workshop"
            tone="sheet"
            title="Bring us the difficult part."
            lead={
              <>
                Have a format you need to keep reading, a native library to replace or a build that
                takes too long? Show us a file that gives you trouble and the result you expect.
                <p>
                  We build Ferramenta at {WORKSHOP.name} in {WORKSHOP.place}. We can help with
                  integration, compatibility testing and long-term maintenance.
                </p>
                <MonoActions>
                  <MonoAction primary href={WORKSHOP.consulting}>
                    Work with us&nbsp;↗
                  </MonoAction>
                  <a href={WORKSHOP.openSource}>Open source&nbsp;↗</a>
                </MonoActions>
              </>
            }
          >
            <MonoWorkshop />
          </MonoChapter>
        </MonoFinaleBand>
      </MonoMagazine>
    </RegistryFacts>
  );
}
