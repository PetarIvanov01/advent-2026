import { getInput } from "./get-input.js";

function main(input) {
  const colors = {
    r: 0,
    o: 1,
    y: 2,
    g: 3,
    b: 4,
    v: 5,
  };

  let len = 6;

  let fq = Array(len).fill(0);

  for (let c of input) {
    fq[colors[c]]++;
  }

  let t = 0;
  let curr = 0;
  let rem = input.length;

  while (rem > 0) {
    let idx = curr;

    while (fq[idx] === 0) {
      idx = (idx - 1 + len) % len;
    }

    if (curr === idx) {
      t += len;
    } else if (curr > idx) {
      t += len - curr + idx;
    } else {
      t += idx - curr;
    }
    fq[idx]--;
    rem--;
    curr = idx;
  }
  console.log(t);
}
const data = await getInput(2);
main(data.trim());
