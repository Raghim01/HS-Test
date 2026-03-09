# How to run
Install packages:
```bash
npm install
```
Run the sript itself:
```bash
npm run start
```
Provide the values for: **a**, **b**, **c**, pressing **Enter** after each value entered. 

# HS-Test Problem

In the process of completing the given task, AI was used to suggest what approaches can be used in order to simulate the tree-like solution of the problem.

First of all, I tried to solve the problem by using a simple while loop, but the problem with this approach was that in order to simulate different paths of the "tree", it just created two linear sequences of numbers incrementing **a** and **b** independently and simultaneously, as if both operations happen at the same time.

```ts
function canReachC(a: number, b: number, c: number): boolean {
  if (a + b === c) return true;
  if (a + b > c) return false;

  let aInc: number = a;
  let bInc: number = b;

  while (aInc < c && bInc < c) {
    if (aInc === c || bInc === c) return true;

    aInc += b;
    bInc += a;
  }

  return false;
}
```

After consulting with the Claude AI about a solution that will simulate the tree-like structure, shown on the screen attached to the task, it came up with the fact that a better way will be to implement a solution that will use recursion.

# Additional Test values

Also AI helped me with some more test cases for the problem:

```
YES:
3, 5, 144
7, 11, 1597
10, 15, 1000010

NO:
6, 10, 999
4, 9, 100
```
