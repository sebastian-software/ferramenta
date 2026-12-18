import type { ArdoMetaFunction as MetaFunction } from "ardo/runtime";

import {
  MonoAction,
  MonoApplications,
  MonoCaption,
  MonoCard,
  MonoCards,
  MonoClosing,
  MonoColophon,
  MonoCredit,
  MonoEngraving,
  MonoFacing,
  MonoOpening,
  MonoPassage,
  MonoProofs,
  MonoSection,
  MonoSheet,
  MonoSyntax,
  MonoTerms,
  MonoVerdict,
  MonoWide,
  MonoWorkshop,
} from "ferramenta-family/monografie";
import { opening } from "ferramenta-family/photography/ferrisma";
import examples from "virtual:examples";

import { SAMPLE } from "../../kit/sample";
import { SpeedChart } from "../../kit/SpeedChart";

export const handle = { layout: "bare" };
export const meta: MetaFunction = () => [
  { title: "Kit — Ferramenta" },
  {
    name: "description",
    content:
      "The Monografie page system of the Ferramenta family, rendered from the package with an invented tool.",
  },
];

/**
 * The kit: every part of a Monografie homepage, rendered from the package with
 * an invented tool. The shell (header, footer, `noindex`) is the root's; the
 * documentation sample is at /kit/docs/.
 */
export default function Kit() {
  return (
    <>
      <MonoOpening
        product="ferrisma"
        photo={opening}
        instrumentLabel={opening.alt}
        kicker={`${SAMPLE.title} 0.0, an invented engine for the kit`}
        title="One reading column."
        subtitle="Specimens that widen, notes in the margin."
        standfirst={`Monografie is the page system of the family site and the engine homepages. This page shows every part with ${SAMPLE.title}, a tool that does not exist, so no figure here is real.`}
        actions={
          <>
            <MonoAction href="#speed" primary detail={SAMPLE.install}>
              The primary action
            </MonoAction>
            <MonoAction href="/kit/docs/" detail="The documentation sample">
              A second action
            </MonoAction>
          </>
        }
        facts={[
          {
            value: (
              <>
                <em>12</em> of 12
              </>
            ),
            label: "invented checks passed",
          },
          { value: "1.0×", label: "the engine's own time" },
          { value: "Rust 1.0+", label: "an invented requirement" },
          { value: "MIT", label: "a sample license line" },
        ]}
      />
      <MonoEngraving seed={1} />
      <MonoSection
        title="A passage with a note."
        standfirst="The standfirst sets up the section in one or two sentences."
      >
        <MonoPassage
          note={{
            term: "Margin note",
            children: "Explains a term beside the passage that uses it.",
          }}
        >
          <p>
            Reading text stays in the visitor&rsquo;s system font on a column narrow enough for
            comfortable lines. Notes sit in the margins on wide screens and move into the text on
            narrow ones.
          </p>
        </MonoPassage>
        <MonoPassage
          note={{ side: "right", figure: "57", children: "a figure set large in a note" }}
        >
          <p>Figures in notes use the monospace face, so they read as measurements.</p>
        </MonoPassage>
        <MonoWide>
          <MonoFacing flow>
            <MonoSheet label="As typed" meta="input.txt">
              <pre data-quantity="">{"3 ft 4 in\n12 km/h"}</pre>
            </MonoSheet>
            <MonoSheet label="As converted" meta="convert()">
              <p>1.016 m</p>
              <p>3.333 m/s</p>
            </MonoSheet>
          </MonoFacing>
          <MonoCaption>
            Two panels hold real output on a member&rsquo;s page, the arrow pointing from source to
            result; here it is a sample.
          </MonoCaption>
        </MonoWide>
      </MonoSection>
      <MonoEngraving seed={2} />
      <section id="speed" aria-label="Chart">
        <div className="mono-axis">
          <MonoWide>
            <SpeedChart />
          </MonoWide>
        </div>
      </section>
      <MonoEngraving seed={3} />
      <MonoSection title="Terms, proofs and cards.">
        <MonoWide>
          <MonoTerms
            items={[
              { term: "parser", description: "Reads the input" },
              { term: "units", description: "The unit tables" },
              { term: "convert", description: "Converts between units" },
              { term: "format", description: "Writes the result" },
            ]}
          />
          <MonoTerms
            prose
            columns={3}
            items={[
              { term: "At build time", description: "A prose term list, three columns." },
              { term: "In your release", description: "Terms in the reading face." },
              { term: "On each start", description: "Each with one line." },
            ]}
          />
        </MonoWide>
        <MonoProofs
          items={[
            { label: "invented_suite.rs", value: "120 / 120" },
            { label: "another_suite.rs", value: "48 / 48" },
          ]}
        />
        <MonoWide>
          <MonoCards>
            <MonoCard title="A card" api="convert()">
              <pre>
                <MonoSyntax html={examples.convert} />
              </pre>
              <MonoVerdict>A verdict line under the code.</MonoVerdict>
            </MonoCard>
            <MonoCard title="Another card" api="parse()">
              <pre>
                <MonoSyntax html={examples.parse} />
              </pre>
            </MonoCard>
            <MonoCard title="A third card">
              <MonoVerdict>Cards hold short, real examples on a member&rsquo;s page.</MonoVerdict>
            </MonoCard>
          </MonoCards>
          <MonoCredit>Credits and footnotes sit under a specimen.</MonoCredit>
        </MonoWide>
      </MonoSection>
      <MonoEngraving seed={4} />
      <MonoSection
        title="The family overview."
        standfirst="The engine catalog is on ferramenta.dev. The application cards show required engines and opt-in integrations separately. The applications and the workshop's brands stand on light cards in their own colors."
      >
        <MonoWide>
          <MonoApplications />
        </MonoWide>
        <MonoWorkshop />
      </MonoSection>
      <MonoEngraving seed={5} />
      <MonoColophon>
        The colophon names the work a member continues and the workshop that makes it.
      </MonoColophon>
      <MonoClosing
        title="The closing repeats the actions."
        standfirst="One sentence on where to start."
        actions={
          <MonoAction href="#speed" primary detail={SAMPLE.install}>
            Start here
          </MonoAction>
        }
        links={<a href="/kit/docs/">The documentation sample</a>}
      />
    </>
  );
}
