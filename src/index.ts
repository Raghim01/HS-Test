import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

async function canReach() {
  const rl = readline.createInterface({ input, output });

  try {
    const a = await rl.question("Enter a: ");
    const b = await rl.question("Enter b: ");
    const c = await rl.question("Enter c: ");

    let numA = Number(a.trim());
    let numB = Number(b.trim());
    const numC = Number(c.trim());

    if (isNaN(numA) || isNaN(numB) || isNaN(numC)) {
      console.error("Error: Inputs must be valid numbers.");
      process.exit(1);
    }

    const result = canReachC(numA, numB, numC);
    console.log(result ? "Yes" : "No");
  } catch (err) {
    console.error("Unexpected error:", err);
    process.exit(1);
  } finally {
    rl.close();
  }
}

canReach();

function canReachC(a: number, b: number, c: number): boolean {
  if (a + b === c) return true;

  if (a + b > c) return false;

  return canReachC(a + b, b, c) || canReachC(a, b + a, c);
}
