import { getInput } from "./get-input.js";
import { MinHeap } from "@datastructures-js/heap";
function getCordinates(robots) {
  return robots.map((e) => e.join(",")).join(";");
}
function buildDistances(region) {
  const n = region.length;
  const m = region[0].length;

  const distances = new Map();
  const queue = [];

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (region[i][j] === "S") {
        queue.push([i, j, 0]);
        distances.set(`${i},${j}`, 0);
      }
    }
  }

  let head = 0;
  while (head < queue.length) {
    let [r, c, inst] = queue[head++];

    for (let [dr, dc] of dirs) {
      const nr = dr + r;
      const nc = dc + c;
      const cord = `${nr},${nc}`;
      const cell = region[nr]?.[nc];

      if (cell === undefined || cell === "#" || distances.has(cord)) continue;

      distances.set(cord, inst + 1);
      queue.push([nr, nc, inst + 1]);
    }
  }

  return distances;
}

function heuristic(robots, distances) {
  return Math.max(...robots.map(([r, c]) => distances.get(`${r},${c}`)));
}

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

    const robots = [];

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        if (region[i][j] === "@") {
          robots.push([i, j]);
        }
      }
    }

    results.push(shortestPath(region, robots));
  }
  function shortestPath(region, robots) {
    const distances = buildDistances(region);

    const visited = new Map([[getCordinates(robots), 0]]);
    const queue = new MinHeap((value) => value[2]);

    queue.insert([robots, 0, heuristic(robots, distances)]);

    while (!queue.isEmpty()) {
      let [currRobotsState, inst, f] = queue.extractRoot();

      const areSafeRobots = currRobotsState.every(
        ([r, c]) => region[r][c] === "S",
      );
      if (areSafeRobots) return inst;

      for (let [dr, dc] of dirs) {
        const nextRobotsState = currRobotsState.map(([r, c]) => {
          const nr = dr + r;
          const nc = dc + c;
          const cell = region[nr]?.[nc];

          if (cell === undefined || cell === "#") return [r, c];

          return [nr, nc];
        });

        const cordinates = getCordinates(nextRobotsState);

        const g = inst + 1;
        const h = heuristic(currRobotsState, distances);
        const f = g + h;

        if (g >= (visited.get(cordinates) ?? Infinity)) continue;

        visited.set(cordinates, g);
        queue.insert([nextRobotsState, g, f]);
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

const realInput = (await getInput(10))
  .trim()
  .split(/\r?\n\r?\n/)
  .map((region) => region.split(/\r?\n/));
console.log(main(realInput));
