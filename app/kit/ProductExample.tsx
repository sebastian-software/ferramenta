import {
  MonoAside,
  MonoAsides,
  MonoChapter,
  MonoDemo,
  MonoDisclosure,
  MonoFigures,
  MonoInterlude,
  MonoPhotoSheet,
  MonoProductPage,
  MonoQuestions,
} from "ferramenta-family/monografie";
import { capture, opening, velocity } from "ferramenta-family/photography/ferroni";

import { SAMPLE } from "./sample";
import { SpeedChart } from "./SpeedChart";

export function ProductExample() {
  return (
    <MonoProductPage
      hero={{
        title: SAMPLE.title,
        product: "ferroni",
        photo: opening,
        instrumentLabel: "Ferroni’s optical reader marking matches on a roll of paper",
        kicker: "Component kit · Fictional product",
        subtitle: "A unit converter for Rust.",
        pitch:
          "A recipe calls for a pound of flour. Your scale reads grams. Convert the amount and catch a mix-up between weight and volume before you start baking.",
        figures: [
          { value: 140, label: "units in the invented catalog", href: "#examples" },
          { value: "3×", label: "an invented speedup, for layout only", href: "#speed" },
          { value: 2, label: "runtimes, Rust and Node.js", href: "#install" },
        ],
      }}
      close={{
        line: "Measure once. Convert anywhere.",
        text: "A closing line for the kit’s invented tool, followed by the way into its guide.",
      }}
      guide="/kit/docs/"
      install={{
        label: "Installation",
        bridge: "Everything so far ran in a recipe. Now it runs in your project.",
        title: "Choose your runtime.",
        lead: "These sample commands illustrate the installation flow. Ferrometro is fictional and the packages do not exist.",
        commands: [
          {
            label: "Rust",
            value: "rust",
            command: SAMPLE.install,
            note: "A fictional requirement: Rust 1.90 or newer.",
          },
          { label: "Node.js", value: "node", command: "npm install ferrometro" },
        ],
      }}
    >
      <MonoChapter
        id="examples"
        label="Examples"
        title="How much flour?"
        lead="Keep the quantity fixed and switch the destination unit. The answer depends on what you measure."
      >
        <MonoDemo
          label="Requested unit"
          inputLabel="Recipe"
          outputLabel="Kitchen scale"
          examples={[
            {
              label: "Grams",
              value: "grams",
              input: "1 lb → g",
              output: "453.59237 g",
              explanation: "Round to 454 g for a kitchen scale that reads whole grams.",
            },
            {
              label: "Cups",
              value: "cups",
              input: "1 lb → cups",
              output: "Density required",
              explanation:
                "A cup of sifted flour weighs less than a cup of packed flour. Ask for the density before converting mass to volume.",
            },
          ]}
        />
        <MonoAsides>
          <MonoAside label="Mass and volume" links={<a href="/kit/docs/">Units and dimensions</a>}>
            <p>
              A pound and a cup measure different things. The converter asks for a density instead
              of guessing one.
            </p>
          </MonoAside>
          <MonoAside label="Exact factors">
            <p>One pound is exactly 453.59237 grams by definition, so the factor never drifts.</p>
          </MonoAside>
          <MonoAside label="Your own units">
            <p>Register a pinch or a handful once and every conversion can use it.</p>
          </MonoAside>
        </MonoAsides>
      </MonoChapter>
      <MonoInterlude
        {...velocity}
        alt="Ferroni’s reader feeds a paper roll past its lens at speed."
      />
      <MonoChapter
        id="speed"
        label="Performance"
        bridge="A correct answer is only useful if it arrives in time."
        title="Where does the time go?"
        align="end"
        tone="steel"
        lead="Compare the cost of reading a quantity with the cost of converting it. All figures in this example are invented."
      >
        <SpeedChart />
        <MonoFigures
          label="Sample figures"
          items={[
            { value: "1,240", label: "Units", description: "An invented count for the kit." },
            { value: "38", label: "Dimensions", description: "Also invented." },
            { value: "MIT", label: "License", description: "Use it anywhere." },
          ]}
        />
      </MonoChapter>
      <MonoChapter
        id="precision"
        label="Precision"
        bridge="Speed matters less than the last digit on the label."
        title="Round at the end."
        lead="Keep the full value while you scale the recipe. Round only when you show the result."
      >
        <MonoPhotoSheet
          photo={{ ...capture, alt: "Ferroni’s reader marks a match on a paper roll." }}
          side="left"
          label="Ten portions"
          meta="scale(10)"
        >
          <p>
            10 × 453.59237 g = <strong>4,535.9237 g</strong>
          </p>
          <p>Rounded once: 4,536 g</p>
          <p>Rounded at every step: 4,540 g</p>
        </MonoPhotoSheet>
        <MonoDisclosure summary="What should the scale display?">
          <p>
            Round the total to 4,536 grams. That’s four grams less than the sum of ten rounded
            portions.
          </p>
        </MonoDisclosure>
      </MonoChapter>
      <MonoChapter
        id="questions"
        label="Questions"
        title="What people ask first."
        lead="Background that does not belong to a single chapter."
      >
        <MonoQuestions
          items={[
            {
              question: "Does Ferrometro need a network connection?",
              answer: <p>No. Every factor ships with the package.</p>,
            },
            {
              question: "Can I add a unit of my own?",
              answer: <p>Yes. Register it once with its dimension and factor.</p>,
            },
            {
              question: "Is Ferrometro real?",
              answer: <p>No. It is the kit’s invented tool, and its figures are invented too.</p>,
            },
          ]}
        />
      </MonoChapter>
    </MonoProductPage>
  );
}
