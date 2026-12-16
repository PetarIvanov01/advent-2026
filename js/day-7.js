import { getInput } from "./get-input.js";

const parseLocationAt = (str) => {
  const [key, ...rest] = str.split(" ");
  const pair = rest.at(-1).split(",");
  return [key, pair];
};

const parseLocationFrom = (str) => {
  const [key, ...rest] = str.split(" ");
  const pair = rest[1].split(",");
  return [key, pair, rest.at(-1)];
};

const parseLocationBetween = (str) => {
  const [key, ...rest] = str.split(" ");
  const nodeX = rest.at(-1);
  const nodeY = rest.at(-3);

  return [key, nodeX, nodeY];
};
function main(input) {
  const knownLocations = new Map();
  const fromLocations = new Map();
  const betweenLocations = new Map();

  for (let i = 0; i < input.length; i++) {
    const location = input[i];

    if (location.includes("at")) {
      const [key, pair] = parseLocationAt(location);
      knownLocations.set(key, { x: Number(pair[0]), y: Number(pair[1]) });
    } else if (location.includes("from")) {
      const [key, pair, fromKey] = parseLocationFrom(location);
      fromLocations.set(key, {
        x: Number(pair[0]),
        y: Number(pair[1]),
        fromKey,
      });
    } else if (location.includes("between")) {
      const [key, nodeA, nodeB] = parseLocationBetween(location);
      betweenLocations.set(key, [nodeA, nodeB]);
    }
  }

  const resolveLoc = (key) => {
    if (knownLocations.has(key)) {
      return knownLocations.get(key);
    }

    if (fromLocations.has(key)) {
      const element = fromLocations.get(key);

      const fromCord = resolveLoc(element.fromKey);

      const x = element.x + fromCord.x;
      const y = element.y + fromCord.y;

      knownLocations.set(key, { x, y });

      return { x, y };
    }

    if (betweenLocations.has(key)) {
      const [nodeA, nodeB] = betweenLocations.get(key);
      const locA = resolveLoc(nodeA);
      const locB = resolveLoc(nodeB);

      const x = (locA.x + locB.x) / 2;
      const y = (locA.y + locB.y) / 2;

      knownLocations.set(key, { x, y });
      return { x, y };
    }
    return null;
  };
  console.log(resolveLoc("SHOVEL"));
}

// Input -> location instruction
// "X is at 123,456" x = cordinates [123, 456]

const data = (await getInput(7)).trim().split("\n");
// const ts = [
//   "X is between F and C",
//   "A is at 10606,13707",
//   "E is at 10379,13888",
//   "F is at 9960,13817",
//   "B is +17,-161 from A",
//   "C is -91,+60 from D",
//   "G is +0,-0 from H",
//   "D is between E and B",
// ];
main(data);
