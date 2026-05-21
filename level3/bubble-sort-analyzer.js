function bubbleSortAnalyzer(arr, comparator) {
    let swaps = 0, iterations = 0;
    for (let end = arr.length - 1; end > 0; end--) {
        let tmp = 0;
        for (let i = 0; i < end; i++) {
            iterations++;
            if (comparator(arr[i], arr[i + 1]) > 0) {
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                tmp++;
            }
        }
        if (tmp > 0) swaps += tmp;
        else break;
    }
    return {
        sortedArray: arr,
        iterations: iterations,
        swaps: swaps
    };
}

const comparator = (a, b) => a - b;

const result = bubbleSortAnalyzer([4, 2, 7, 1, 3], comparator);

console.log(result);