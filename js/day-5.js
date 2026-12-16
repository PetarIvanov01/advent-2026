import { getInput } from "./get-input.js";
function octal(a) {
  return Number(a.toString(8));
}

const bksp = (input) => {
  const str = String(input);

  if (str.length <= 1) return 0;
  return Number(str.slice(0, str.length - 1));
};

const calc = (curr, op) => {
  let x = op.slice(1, op.length - 1);

  if (!Number.isNaN(Number(x))) {
    curr = String(curr) + x;
  } else if (x[0] === "*") {
    curr = Number(curr) * Number(x.slice(1));
  } else if (x[0] === "/") {
    curr = Math.floor(Number(curr) / Number(x.slice(1)));
  } else if (x[1] === "-" && x[2] === ">") {
    curr = String(curr).replaceAll(x[0], x.at(-1));
  } else if (x === "bksp") {
    curr = bksp(curr);
  } else if (x === "oct") {
    curr = octal(curr);
  }
  return Number(curr);
};

function main(input) {
  const visited = new Set();
  function track(curr = 0, depth = 0) {
    if (visited.has(curr)) {
      return;
    }

    visited.add(curr);
    for (let op of input) {
      let newCurr = calc(curr, op);
      newCurr = String(newCurr).length <= 4 ? newCurr : curr;
      track(newCurr, depth + 1, input.slice(depth));
    }
  }

  track(0, 0);
  console.log([...visited].reduce((a, b) => a + b));
}

const data = (await getInput(5)).trim().split(" ");
main(data);
