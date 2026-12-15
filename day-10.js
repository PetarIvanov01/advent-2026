import { getInput } from "./get-input.js";
function main(input) {
  const regions = input;

  const dirs = [
    [0, 1], // right
    [1, 0], // down
    [-1, 0], // up
    [0, -1], // left
  ];

  const results = [];
  for (const region of regions) {
    const n = region.length;
    const m = region[0].length;

    let instructions = 0;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        if (region[i][j] === "@") {
          instructions += shortestPath(region, i, j);
        }
      }
    }
    results.push(instructions);
  }

  function shortestPath(region, i, j) {
    const n = region.length;
    const m = region[0].length;

    const visited = new Set();
    const queue = [[i, j, 0]];

    while (queue.length !== 0) {
      let [r, c, inst] = queue.shift();

      if (region[r][c] === "S") return inst;

      for (let [dr, dc] of dirs) {
        const nr = dr + r;
        const nc = dc + c;
        const cord = `${nr},${nc}`;
        const cell = region[nr]?.[nc];

        if (cell === undefined || cell === "#" || visited.has(cord)) continue;

        visited.add(cord);
        queue.push([nr, nc, inst + 1]);
      }
    }

    throw new Error("There is no shelter");
  }

  return results.reduce((acc, curr) => acc * curr, 1);
}

const testI = [
  [
    "###################",
    "#@#...#@....#@....#",
    "#.#.#.#.###.#.#####",
    "#...#.#.#.#.#.#...#",
    "#.#####.#.#.#.#.#.#",
    "#....S#...#S#...#S#",
    "###################",
  ],
  [
    "#########################",
    "#@..#.#@....#@..#.#@....#",
    "#.###.#.#####.#.#.#####.#",
    "#.....#.#...#.#.#.#.#...#",
    "#####.#.#.###.###.#.#.###",
    "#....S#....S#....S#....S#",
    "#########################",
  ],
  [
    "#########################",
    "#@..#...#@....#.#@......#",
    "#.#.#.#.#.#####.#.#.#####",
    "#.#...#.#.#.....#.#.....#",
    "#.#######.#.###.#.#####.#",
    "#...#...#.#...#.#.#...#.#",
    "#.#.#.###.###.#.#.###.#.#",
    "#.#....S#.....#S#...#..S#",
    "########################",
  ],
];
// console.log(main(testI));

// const realInput = (await getInput(10))
//   .trim()
//   .split(/\r?\n\r?\n/)
//   .map((region) => region.split(/\r?\n/));
// console.log(main(realInput));
