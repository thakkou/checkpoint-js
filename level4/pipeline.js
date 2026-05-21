function pipeline(initialValue, functions) {
    return functions.reduce((acc, f, i) => {
        const v = f(acc.finalValue);
        acc.steps.push({ index: i, input: acc.finalValue, output: v });
        acc.finalValue = v;
        return acc;
    }, {
        finalValue: initialValue,
        steps: []
    });
}

// const functions = [
//   (val) => val + 1,
//   (val) => val * 2,
//   (val) => `Result: ${val}`,
// ];

// const result = pipeline(0, functions);

// console.log(result);