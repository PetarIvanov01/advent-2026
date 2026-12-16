import { getInput } from "./get-input.js";

function main(input) {
  const fq = input.reduce(
    (acc, curr) => acc.set(curr, (acc.get(curr) || 0) + 1),
    new Map(),
  );

  let fG = [Infinity, null],
    sG = [Infinity, null],
    tG = [Infinity, null];

  for (let [n, c] of fq) {
    if (c < fG[0]) {
      tG[0] = sG[0];
      tG[1] = sG[1];

      sG[0] = fG[0];
      sG[1] = fG[1];

      fG[0] = c;
      fG[1] = n;
    } else if (c < sG[0]) {
      tG[0] = sG[0];
      tG[1] = sG[1];

      sG[0] = c;
      sG[1] = n;
    } else if (c < tG[0]) {
      tG[0] = c;
      tG[1] = n;
    }
  }

  const m = fG[1] * sG[1] * tG[1];
  console.log(m);
}

const _i = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
];

const data = await getInput(1);
const r = data.split("\n").map(Number);

main(r);
