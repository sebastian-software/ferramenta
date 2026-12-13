import {
  MonoChapter,
  MonoDemo,
  MonoDisclosure,
  MonoProductPage,
  MonoSpread,
} from "ferramenta-family/monografie";
import { opening } from "ferramenta-family/photography/ferroni";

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
      }}
      guide="/kit/docs/"
      install={{
        label: "04 / Installation",
        title: "Choose your runtime.",
        lead: "These sample commands illustrate the installation flow. Ferrometro is fictional and the packages do not exist.",
        commands: [
          { label: "Rust", value: "rust", command: SAMPLE.install },
          { label: "Node.js", value: "node", command: "npm install ferrometro" },
        ],
      }}
    >
      <MonoChapter
        id="examples"
        label="01 / Examples"
        title="How much flour?"
        tone="sheet"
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
      </MonoChapter>
      <MonoChapter
        id="speed"
        label="02 / Performance"
        title="Where does the time go?"
        lead="Compare the cost of reading a quantity with the cost of converting it. All figures in this example are invented."
      >
        <SpeedChart />
      </MonoChapter>
      <MonoChapter
        id="precision"
        label="03 / Precision"
        title="Round at the end."
        tone="graphite"
        lead="Keep the full value while you scale the recipe. Round only when you show the result."
      >
        <MonoSpread layout="balanced">
          <div>
            Ten pounds of flour weigh 4,535.9237 grams. Rounding each pound first gives you 4,540
            grams.
          </div>
          <MonoDisclosure summary="What should the scale display?">
            <p>
              Round the total to 4,536 grams. That’s four grams less than the sum of ten rounded
              portions.
            </p>
          </MonoDisclosure>
        </MonoSpread>
      </MonoChapter>
    </MonoProductPage>
  );
}
