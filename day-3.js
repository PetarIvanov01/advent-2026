import { getInput } from "./get-input.js";

function getCord(x, y) {
  return `${x},${y}`;
}
function main(input) {
  const n = input.length;
  const m = input[0].length;

  const sett = new Set();

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < m; c++) {
      if (input[r][c] === "#") {
        const cord = getCord(r, c);
        sett.add(cord);
      }
    }
  }

  let t = 0;
  let findSquareAdj = (r, c) => {
    for (let i = r; i < n; i++) {
      for (let j = c + 1; j < m; j++) {
        if (input[i][j] !== "#") continue;
        let pC = [i, j];

        let dR = pC[0] - r;
        let dC = pC[1] - c;

        const pB = [r + dC, c - dR];

        const pD = [pB[0] + dR, pB[1] + dC];

        if (sett.has(getCord(pB[0], pB[1])) && sett.has(getCord(pD[0], pD[1])))
          t++;
      }
    }
  };
  for (const cord of sett) {
    findSquareAdj(...cord.split(",").map(Number));
  }
  console.log(t);
}

const testCases = [
  {
    input: [
      ["#", ".", ".", ".", "#"],
      [".", ".", ".", ".", "."],
      [".", ".", ".", ".", "."],
      [".", ".", ".", ".", "."],
      ["#", ".", ".", ".", "#"],
    ],
    expected: 1,
  },
  {
    input: [
      [".", "#", ".", ".", "."],
      [".", ".", ".", ".", "#"],
      [".", ".", ".", ".", "."],
      ["#", ".", ".", ".", "."],
      [".", ".", ".", "#", "."],
    ],
    expected: 1,
  },
  {
    input: [
      [".", ".", "#", ".", "."],
      [".", ".", ".", ".", "."],
      ["#", ".", ".", ".", "#"],
      [".", ".", ".", ".", "."],
      [".", ".", "#", ".", "."],
    ],
    expected: 1,
  },
  {
    input: [
      [".", ".", ".", ".", "#", ".", "."],
      [".", ".", ".", ".", ".", ".", "."],
      ["#", ".", ".", ".", ".", ".", "."],
      [".", ".", ".", ".", ".", ".", "."],
      [".", ".", ".", ".", ".", ".", "#"],
      [".", ".", ".", ".", ".", ".", "."],
      [".", ".", "#", ".", ".", ".", "."],
    ],
    expected: 1,
  },
];
const data = (await getInput(3))
  .trim()
  .split("\n")
  .map((e) => e.split(""));
// testCases.forEach((t) => main(t.input));
main(data);
