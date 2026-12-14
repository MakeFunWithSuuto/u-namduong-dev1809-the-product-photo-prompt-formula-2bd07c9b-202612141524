import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SHARED_SLOTS =
  "Lighting: 5500K broad key 45° high-left, soft right fill, back-right rim. " +
  "Background: seamless matte light-gray sweep, grounded contact shadow. " +
  "Camera angle: 3/4 front, 20° elevation, centered, 75% frame. " +
  "Lens: 90mm macro, f/8, focus-stacked, sharp throughout. " +
  "Style: true-color e-commerce realism, crisp detail, no props or text.";

const FORMULA = [
  "Formula:",
  `Studio photo: [COLOR/MATERIAL] [PRODUCT]. ${SHARED_SLOTS}`,
  "",
  "Example:",
  `Studio photo: sage ceramic espresso cup. ${SHARED_SLOTS}`,
].join("\n");

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), FORMULA, "utf8");
