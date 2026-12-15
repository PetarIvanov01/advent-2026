On each step of the algorithm it picks the node according to a value "f"
- "f" is a parameter equal to the sum of two other params "g" and "h".

On each step it picks the node which has lowest 'f'

g - the cost between the start and a given square on the grid
h - the cost to move from the given square to the final destination

Optionst to calc h:
 - manhattan distance


###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

```js
function calculateHValue(row, col, dest) {
return Math.sqrt(
        (row - dest.first) *
        (row - dest.first) +
        (col - dest.second) *
        (col - dest.second)
    );
}
```
