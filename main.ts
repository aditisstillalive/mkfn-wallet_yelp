// Your Wallet's One-Line Yelp Review of Your Spending — make.fun entry.
// Writes one Yelp-style review, stars first, in a tired wallet's first-person
// voice, to /output/entry.txt (gate: 1 to 199 characters, one line).
// Judge order: a wallet's review of its owner's spending with one specific
// impulse buy or subscription; the joke lands (setup + sting); put-upon but
// fond voice; concrete amounts; a fresh angle that stays warm.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199; // the gate

// Pass 1: eight angles, one concrete purchase each. Pass 2 (after re-reading
// the brief: "put-upon and fond at once", a customer who has been through a
// great deal): the pick keeps one 2 a.m. impulse buy and its per-loaf math as
// the sting, and closes on the wallet still keeping his receipt like a keepsake.
const DRAFTS: string[] = [
  // impulse buy + cost-per-use math, the wallet keeps the receipt
  "★★☆☆☆ At 2 a.m. he spent $212 on a bread maker \"to save on bread.\" It has made one loaf. That's a $212 loaf. I keep the receipt in my photo sleeve, like a baby picture.",
  // absurd purchase vs. living situation
  "★★☆☆☆ Was there the night he bought a $340 kayak at 2 a.m. We live on the fourth floor. It's still in the box. He paid extra for express shipping.",
  // loyalty-card "savings"
  "★☆☆☆☆ She buys a $6 latte to fill the free-latte card. Nine punches in, she has spent $54 to save $6. I keep the card in my best slot. It's doing great.",
  // forgotten subscription
  "★☆☆☆☆ Fourteen months of $39.99 to a gym she visited once, to use the bathroom. I'm the only one of us who still has the membership card on me.",
  // cancelling one subscription to fund three
  "★★☆☆☆ She cancelled Netflix to save money, then subscribed to three budgeting apps. All three mention me. None of them has ever visited.",
  // contents of the wallet itself
  "★★★☆☆ Six years of service. Contents: $3, nine receipts for things he returned, and a punch card for a sub shop that closed in 2019. Would stay again.",
  // round-ups
  "★☆☆☆☆ The round-up savings app has squirrelled away $41.17 this year. He spent it on one dinner to celebrate the $41.17. I was not consulted.",
  // tap-to-pay
  "★★☆☆☆ Since tap-to-pay he doesn't even open me. He just waves me at a vending machine and $4 vanishes. I used to be a wallet. Now I'm a wand.",
];
const PICK = 0;

const review = DRAFTS[PICK];
const chars = [...review].length;
if (chars < 1 || chars > MAX_CHARS) throw new Error(`review is ${chars} chars; gate allows 1 to ${MAX_CHARS}`);
if (/[\r\n]/.test(review)) throw new Error("review must be one line");

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
