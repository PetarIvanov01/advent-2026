import { getInput } from "./get-input.js";

function calc(a, b, sign = "+") {
  if (sign === "-") return a - b;
  return a + b;
}

function resolve(token, acc) {
  return token === "acc" ? acc : Number(token);
}

function compare(x, y, op) {
  return op === "<" ? x < y : x > y;
}
function main(input) {
  let acc = 2026;

  for (const exp of input) {
    const [, , x, op, y, condition, , cmp, cmpX] = exp.split(" ");

    if (condition === "if" && !compare(acc, Number(cmpX), cmp)) {
      continue;
    }

    acc = calc(resolve(x, acc), resolve(y, acc), op);
  }
}

/*
  We can remove the - "acc", "="

  required tokens:
   - acc
   - sign (- / +)
   - number (it can be negative)

  optional tokens:
   - if - 3
   - acc - 4
   - sign (>/<) - 5
   - number - 6

 */
const testD = [
  "acc = acc + 48 if acc < 460",
  "acc = 1538 - acc", //
  "acc = 2109 - acc if acc > 1055",
  "acc = acc + 513",
  "acc = acc + -8 if acc > 1554",
  "acc = 3937 - acc",
  "acc = 4773 - acc if acc > 2385",
  "acc = acc + 1 if acc > 2380",
  "acc = 4765 - acc if acc < 2382",
  "acc = acc + -1 if acc < 2384",
  "acc = 4769 - acc if acc < 2385",
  "acc = acc + -359",
];

const data = (await getInput(11)).trim().split("\n");
main(data);
