import { getInput } from "./get-input.js";
function main(input) {
  const _passwordStart = 100_000_000_000_000 + input[1];

  const passwordStart = input[1];
  const passwordLength = input[2];
  const m = passwordLength + passwordStart;

  let n = 1;
  const seed = input[0].split("");

  for (let i = 0; i <= m; i++, n++) {
    const nstring = seed.slice(i, i + n);
    seed.push(...nstring.reverse());
  }

  const ss = seed.slice(passwordStart - 1, m - 1).join("");

  return ss;
}

function part2(input) {
  let [seed, passStart, passL] = input;
  passStart += 100_000_000_000_000;
  const seedL = seed.length;

  function getChar(position) {
    while (position >= seedL) {
      const i = Math.floor((Math.sqrt(1 + 8 * (position - seedL)) - 1) / 2);

      const blockStart = seedL + (i * (i + 1)) / 2;
      const offset = position - blockStart;

      position = 2 * i - offset;
    }
    return seed[position];
  }

  let result = "";

  for (let i = 0; i < passL; i++) {
    result += getChar(passStart - 1 + i);
  }
  return result;
}

const ts = ["abcde", 60, 8];
const prodD = ["grbnkwpq", 1349, 16];

console.log(part2(prodD));
