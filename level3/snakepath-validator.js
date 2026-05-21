function isSnakePath(grid) {
    // step 1
    const ones = grid.flatMap(
        (row, i) => row
            .map((cell, j) => [i, j])
            .filter(([_, j]) => row[j] === 1)
    );
    // step 2
    if (ones.length === 0) return false;
    else if (ones.length === 1) return true;
    else if (ones.some(
        // has no neighbor
        ([x, y]) => !ones.some(
            ([a, b]) => a === x && (b === y-1 || b === y+1) ||
                b === y && (a === x-1 || a === x+1)
        )
        )) return false;
    // step 3
    const visited = new Set();
    let elements = [ones[0]];
    while (elements.length > 0) {
        let next = new Set();
        for (const element of elements) {
            visited.add(element);
            ones.forEach(([i, j]) => {
                if ((i === element[0] && (j === element[1]-1 || j === element[1]+1) ||
                j === element[1] && (i === element[0]-1 || i === element[0]+1)) &&
                ![...visited].some(([x, y]) => x === i && y === j))
                    next.add([i, j]);
            });
        }
        elements = [...next];
    }
    if (visited.size < ones.length) return false;
    return true;
}

const grid1 = [
  [1, 0, 0, 0],
  [1, 1, 0, 0],
  [0, 1, 1, 0],
  [0, 0, 1, 0],
];

const grid2 = [
  [1, 0, 0, 0],
  [1, 0, 1, 0],
  [0, 0, 1, 0],
  [0, 0, 1, 0],
];

console.log(isSnakePath(grid1)); // true
console.log(isSnakePath(grid2)); // false