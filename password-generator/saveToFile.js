import fs from "fs";

export function saveToFile(filename, data) {
  try {
    fs.writeFileSync(filename, data, "utf8");
    console.log(`\nSaved to file: ${filename}`);
  } catch (err) {
    console.error("Error saving file:", err);
  }
}
