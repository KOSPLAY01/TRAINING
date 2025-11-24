import { randomInt } from "crypto";

const sets = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
};

const ambiguous = new Set(["O","0","I","l","1"]);

/**
 * Build character pool string based on options
 */
function buildPool(options) {
  const { includeLower, includeUpper, includeNumbers, includeSymbols, excludeAmbiguous } = options;
  let pool = "";

  if (includeLower) pool += sets.lower;
  if (includeUpper) pool += sets.upper;
  if (includeNumbers) pool += sets.numbers;
  if (includeSymbols) pool += sets.symbols;

  if (!pool) throw new Error("At least one character class must be selected.");

  if (excludeAmbiguous) {
    pool = Array.from(pool)
      .filter(ch => !ambiguous.has(ch))
      .join("");
  }

  if (!pool) throw new Error("Character pool is empty after excluding ambiguous characters.");

  return pool;
}

/**
 * Generate a single password using crypto.randomInt
 */
export function generatePassword({ length = 16, pool }) {
  if (!pool) throw new Error("Character pool required.");
  const poolArr = pool.split("");
  const poolLen = poolArr.length;
  let password = "";

  for (let i = 0; i < length; i++) {
    const idx = randomInt(0, poolLen); // crypto.randomInt is secure
    password += poolArr[idx];
  }
  return password;
}

/**
 * Generate one or more passwords
 */
export function generatePasswords(options = {}) {
  const { length = 16, count = 1 } = options;

  if (!Number.isInteger(length) || length < 1) throw new Error("Invalid length");
  if (!Number.isInteger(count) || count < 1) throw new Error("Invalid count");

  const pool = buildPool(options);
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push(generatePassword({ length, pool }));
  }
  return result;
}
