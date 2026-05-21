function insertionSortAnalyzer(arr, comparator) {
    let swaps = 0, iterations = 0;
    for (let i = 1; i < arr.length; i++) {
        for (let j = i-1; j >= 0; j--) {
            iterations++;
            if (comparator(arr[j], arr[j+1]) > 0) {
                [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
                swaps++;
            } else break;
        }
    }
    return {
        sortedArray: arr,
        iterations: iterations,
        swaps: swaps
    };
}

const comparator = (a, b) => a - b;

const result = insertionSortAnalyzer([5, 2, 4, 6, 1, 3], comparator);

console.log(result);