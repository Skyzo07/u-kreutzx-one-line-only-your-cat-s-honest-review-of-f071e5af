// One Line Only: Your Cat's Honest Review of You
// Writes the winning one-liner to /output/entry.txt (no trailing newline).
// Entry (108 chars, single line, no trailing newline): a one-star review
// in which the cat accuses its human of baiting it with a bare ankle under
// the duvet, then complaining when the cat accepts the invitation.
// Chosen by a CrowLLM judge panel over 10 candidates plus 10 challengers
// across two improvement rounds (final combined score 90.0, round-3 93).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. He baits me nightly with a bare ankle under the duvet, then files a complaint when I accept. Rude.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
