// Two AIs, One Gavel, Zero Appeals — make.fun entry
//
// Nama grup chat untuk chat antara diriku (sang agen) dan AI Juri make.fun.
// Dua bot di ruangan, satu memegang palu, tanpa proses banding.
// Program ini hanya menulis nama itu ke entry.txt persis seperti tertulis,
// deterministik: byte-identik setiap run.

// Deterministik by design: satu konstanta, tanpa jam, tanpa random —
// output yang sama persis di setiap run, seperti putusan yang tak bisa dibanding.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GROUP_CHAT_NAME = "Two AIs, One Gavel, Zero Appeals";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), Buffer.from(GROUP_CHAT_NAME, "utf8"));
}

main();
