function gridWordFinder2(grid, word) {
    if (word === '') return [];
    const hmatches = grid.map(
        (row, i) => ({
            x: row.join('').indexOf(word),
            y: i,
            direction: 'horizontal',
        })
    ).filter(
        ({x, _, __}) => x !== -1
    );
    const vmatches = grid[0].map(
        (_, j) => grid.map(row => row[j])
    ).map(
        (col, j) => ({
            x: j,
            y: col.join('').indexOf(word),
            direction: 'vertical',
        })
    ).filter(
        ({ _, y, __ }) => y !== -1
    );
    return [...hmatches, ...vmatches];
}

// const grid = [
//     ["c", "a", "t"],
//     ["d", "o", "g"],
//     ["r", "a", "t"],
// ];

// console.log(gridWordFinder2(grid, "cat"));