import fs from "fs";
import path from "path";

export async function saveToFile(filename, passwords) {
  const filepath = path.resolve(process.cwd(), filename);
  const now = new Date().toISOString();
  const contentHeader = `# Passwords generated: ${now}\n`;
  const contentBody = passwords.map((p, i) => `${i + 1}. ${p}`).join("\n");
  const entry = `${contentHeader}${contentBody}\n\n`;

  fs.appendFileSync(filepath, entry, { encoding: "utf8", flag: "a" });
  return filepath;
}
