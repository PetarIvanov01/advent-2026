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
  let findSquare = (r, c) => {
    for (let j = c + 1; j < m; j++) {
      if (input[r][j] !== "#") continue;
      let pC = [r, j];

      const width = pC[1] - c;

      const pB = [r + width, c];
      const pD = [r + width, width + c];

      if (sett.has(getCord(pB[0], pB[1])) && sett.has(getCord(pD[0], pD[1])))
        t++;
    }
  };
  for (const cord of sett) {
    findSquare(...cord.split(",").map(Number));
  }
  console.log(t);
}

const t = ["#...#", ".....", ".....", ".....", "#...#"];
const data = await getInput(3);
console.log(data);
main(data.trim().split("\n").map((e) => e.split("")));
