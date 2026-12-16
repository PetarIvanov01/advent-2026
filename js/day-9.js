import { getInput } from "./get-input.js";
function main(input) {
  const objPrintT = {
    "|": 2,
    "-": 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
  };

  const n = input.length;
  const m = input[0].length;
  const grid = input;

  const connections = {
    "|": [
      [-1, 0],
      [1, 0],
    ],
    "-": [
      [0, -1],
      [0, 1],
    ],
    F: [
      [1, 0],
      [0, 1],
    ],
    7: [
      [1, 0],
      [0, -1],
    ],
    L: [
      [-1, 0],
      [0, 1],
    ],
    J: [
      [-1, 0],
      [0, -1],
    ],
  };

  const dirs = [
    [0, 1], // right
    [1, 0], // down
    [-1, 0], // up
    [0, -1], // left
  ];
  function hasConn(shape, dr, dc) {
    return connections[shape].some(([r, c]) => r === dr && c === dc);
  }

  let hasUpdate;

  do {
    hasUpdate = false;

    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        if (grid[i][j] !== ".") continue;

        // | - F 7 L J
        let possibleShapes = Object.keys(connections);

        for (let [dr, dc] of dirs) {
          const nr = dr + i;
          const nc = dc + j;

          if (nr >= n || nc >= m || nr < 0 || nc < 0 || grid[nr][nc] === "#") {
            possibleShapes = possibleShapes.filter(
              (shape) => !hasConn(shape, dr, dc),
            );
            continue;
          }

          const nb = grid[nr][nc];

          if (nb === ".") {
            continue;
          }

          const required = hasConn(nb, -dr, -dc);

          possibleShapes = possibleShapes.filter(
            (shape) => hasConn(shape, dr, dc) === required,
          );
        }

        if (i === 1 && j === 2) {
          console.log(possibleShapes);
        }
        if (possibleShapes.length === 1) {
          grid[i][j] = possibleShapes[0];
          hasUpdate = true;
        }
      }
    }
  } while (hasUpdate);

  let time = 0;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      const shape = grid[i][j];

      if (shape === "#" || shape === ".") continue;

      const pF = 1 + i + j * 1000;

      const base = objPrintT[shape];
      time += base * pF;
    }
  }

  console.log(time);
}

const easyT = [
  [".", ".", ".", "#", ".", "."],
  [".", ".", ".", ".", ".", "."],
  ["F", ".", ".", ".", "F", "."],
  ["L", ".", ".", "7", ".", "."],
  [".", ".", ".", ".", ".", "."],
  [".", ".", ".", "#", ".", "."],
];

// const rD = (await getInput(9)).split("\n").map((e) => e.split(""));
main(easyT);

/*
  # is an obstruction; no traces can pass through this tile.
  . is a damaged trace. A trace clearly was supposed to be here, but you can't tell what shape it needs to be.
  | is a vertical trace. It connects to the tiles above and below it.
  - is a horizontal trace. It connects to its left and right.
  The last four types of tiles are all corner-shaped traces:
  F connects to the tile below it and the tile to the right.
  7 connects to the tile below it and the tile to the left.
  L connects to the tile above it and the tile to the right.
  J connects to the tile above it and the tile to the left.
*/

/*
  | takes 2 microseconds to print.
  - takes 3 microseconds to print.
  F takes 5 microseconds to print.
  7 takes 7 microseconds to print.
  L takes 11 microseconds to print.
  J takes 13 microseconds to print.
*/
