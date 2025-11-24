#!/usr/bin/env node
import inquirer from "inquirer";
import { generatePasswords } from "./lib/generator.js";
import clipboardy from "clipboardy";
import fs from "fs";
import path from "path";

async function savePasswordsToFile(filename, passwords) {
  const filepath = path.resolve(process.cwd(), filename);
  const now = new Date().toISOString();
  const contentHeader = `# Passwords generated: ${now}\n`;
  const contentBody = passwords.map((p, i) => `${i + 1}. ${p}`).join("\n");
  const entry = `${contentHeader}${contentBody}\n\n`;

  fs.appendFileSync(filepath, entry, { encoding: "utf8", flag: "a" });
  return filepath;
}


const MAIN_PROMPTS = [
  {
    type: "number",
    name: "length",
    message: "Password length (8-128):",
    default: 16,
    validate(value) {
      if (!Number.isInteger(value) || value < 8 || value > 128) {
        return "Please enter an integer between 8 and 128.";
      }
      return true;
    },
  },
  {
    type: "number",
    name: "count",
    message: "How many passwords to generate?",
    default: 1,
    validate(value) {
      if (!Number.isInteger(value) || value < 1 || value > 1000) {
        return "Enter an integer between 1 and 1000.";
      }
      return true;
    },
  },
  {
    type: "confirm",
    name: "includeLower",
    message: "Include lowercase letters (a-z)?",
    default: true,
  },
  {
    type: "confirm",
    name: "includeUpper",
    message: "Include uppercase letters (A-Z)?",
    default: true,
  },
  {
    type: "confirm",
    name: "includeNumbers",
    message: "Include numbers (0-9)?",
    default: true,
  },
  {
    type: "confirm",
    name: "includeSymbols",
    message: "Include symbols (e.g. !@#$%)?",
    default: true,
  },
  {
    type: "confirm",
    name: "excludeAmbiguous",
    message: "Exclude ambiguous characters (e.g. O,0,I,l,1)?",
    default: true,
  },
  {
    type: "confirm",
    name: "copyToClipboard",
    message: "Copy the first generated password to the clipboard?",
    default: true,
  },
  {
    type: "confirm",
    name: "saveToFile",
    message: "Save all generated passwords to a file?",
    default: false,
  },
  {
    type: "input",
    name: "filename",
    message: "Filename to save to:",
    default: "generated-passwords.txt",
    when(answers) {
      return answers.saveToFile === true;
    },
    validate(value) {
      if (!value || value.trim() === "") return "Please enter a filename.";
      return true;
    },
  },
];

async function main() {
  console.log("🔐 Password Generator — CLI\n");

  try {
    const answers = await inquirer.prompt(MAIN_PROMPTS);

    const {
      length,
      count,
      includeLower,
      includeUpper,
      includeNumbers,
      includeSymbols,
      excludeAmbiguous,
      copyToClipboard,
      saveToFile,
      filename,
    } = answers;

    const options = {
      length,
      count,
      includeLower,
      includeUpper,
      includeNumbers,
      includeSymbols,
      excludeAmbiguous,
    };

    const passwords = generatePasswords(options);

    console.log("\nGenerated password(s):\n");
    passwords.forEach((pw, i) => {
      console.log(`${i + 1}. ${pw}`);
    });

    if (copyToClipboard && passwords.length > 0) {
      try {
        await clipboardy.write(passwords[0]);
        console.log("\n✅ First password copied to clipboard.");
      } catch (err) {
        console.warn("\n⚠️ Could not copy to clipboard:", err.message || err);
      }
    }
    if (saveToFile) {
      const savedPath = await savePasswordsToFile(filename, passwords);
      console.log(`\n💾 Saved to ${savedPath}`);
    }
    console.log("\nDone. Stay secure! 🔐");
  } catch (err) {
    console.error("Error:", err.message || err);
    process.exit(1);
  }
}

main();
