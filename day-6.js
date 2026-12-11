import { getInput } from "./get-input.js";

function main(input) {
  const adj = [];

  for (const [vertex, neighbours] of input) {
    adj[vertex] ??= new Set();

    for (const nb of neighbours) {
      adj[nb] ??= new Set();

      adj[vertex].add(nb);
      adj[nb].add(vertex);
    }
  }

  const corners = [];
  adj.forEach((nbs, v) => {
    if (nbs.size === 2) {
      corners.push(v);
    }
  });

  const cornerDistances = [];
  for (const c of corners) {
    cornerDistances.push(bfs(c));
  }

  // Calculate the shortest distance from the given corner
  // to every vertex in the graph.
  function bfs(node) {
    const queue = [node];
    const distances = new Array(adj.length).fill(-1);

    distances[node] = 0;

    while (queue.length !== 0) {
      const v = queue.shift();
      for (const nb of adj[v]) {
        // Continue becasue we already have the shortest distance
        if (distances[nb] !== -1) continue;

        distances[nb] = distances[v] + 1;
        queue.push(nb);
      }
    }
    return distances;
  }

  let center = -1;
  let minDistance = Infinity;

  adj.forEach((_, vertex) => {
    const distances = cornerDistances.map((r) => r[vertex]);
    const maxDistance = Math.max(...distances);

    if (maxDistance < minDistance) {
      minDistance = maxDistance;
      center = vertex;
    }
  });

  // console.log(adj);
  console.log("----");
  for (let i = 0; i < corners.length; i++) {
    console.log(
      `Corner ${corners[i]} -> distances: ${cornerDistances[i].join(", ")}`,
    );
  }
  console.log("----");
  // From here starts part 2

  const p1 = [1, 0];
  const p2 = [0, 2];

  // const p1 = [47, 30];
  // const p2 = [29, 59];
  // const p3 = [56, 35];

  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];

  console.log(dx, dy);
  const wanted = 6;

  const topLeft = cornerDistances.find((d) => d[2] - d[1] === dx + dy);
  const topRight = cornerDistances.find((d) => d[2] - d[1] === -dx + dy);

  const leftDistanceChange = topLeft[wanted] - topLeft[1];
  const rightDistanceChange = topRight[wanted] - topRight[1];

  const offsetX = (leftDistanceChange - rightDistanceChange) / 2;
  const offsetY = (leftDistanceChange + rightDistanceChange) / 2;

  const result = [p1[0] + offsetX, p1[1] + offsetY];
}

// const data = (await getInput(6))
//   .trim()
//   .split("\n")
//   .map((e) => {
//     const [x, rest] = e.split("-");
//     return [Number(x), rest.split(",").map(Number)];
//   });

const testD = [
  [7, [8]],
  [6, [9, 8]], // Here
  [1, [4, 6]], // Here
  [5, [7, 6, 2]], // Here
  [9, [2, 4]],
  [3, [1]],
  [8, [3]],
];

main(testD);

/*
  1 -> 3, 4, 6
  2 -> 5, 9
  3 -> 1, 8
  4 -> 1, 9
  5 -> 2, 6, 7
  6 -> 1, 5, 8, 9
  7 -> 5, 8
  8 -> 3, 6, 7
  9 -> 2, 4, 6
*/

// 4--9--2
// |  |  |
// 1--6--5
// |  |  |
// 3--8--7
//
//
//
//
