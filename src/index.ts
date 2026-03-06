function canReachC(a: number, b: number, c: number): boolean {
  if (a + b === c) return true;

  if (a + b > c) return false;

  return canReachC(a + b, b, c) || canReachC(a, b + a, c);
}

console.log(canReachC(5, 7, 123) ? "He" : "NO");
