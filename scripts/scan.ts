import { exec } from "child_process";
import { analyzeVulnerability } from "../src/ai";

exec("npx eslint 'src/**/*.ts' -f json", async (err, stdout) => {
  if (stdout) {
    const aiResult = await analyzeVulnerability(stdout);
    console.log("AI Analysis:\n", aiResult);
  }
});