import { getInput } from "./get-input.js";

function main(barcodes) {
  let total = 0;

  for (let line of barcodes) {
    let printerInstructions = [];
    let i = 0;
    let k = 1;

    while (i < line.length && k <= line.length) {
      // console.log(`${i}(${line[i]}) % ${k} = ${i % k};`);
      if (line[i] === "?") {
        i++;
        continue;
      } else if (
        printerInstructions[i % k] === undefined ||
        printerInstructions[i % k] === line[i]
      ) {
        printerInstructions[i % k] = line[i];
        i++;
        continue;
      }
      printerInstructions = [];
      k++;
      i = 0;
    }
    total += k;
  }

  console.log(total);
}

/*
 * list of barcodes
 * Each line barcode has colors in order
 * "?" = represents a not-determined color
 *
 * !Printer charges per instruction (one color)!
 */

const data = (await getInput(4))
  .trim()
  .split("\n")
  .join("")


main([data]);
