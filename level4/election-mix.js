function createCurriedFilterAndMap(criteria, mapper) {
    return o => {
        const no = Object.fromEntries(Object.entries(o).filter(
            ([k, v]) => criteria(k, v)
        ).map(
            ([k, v]) => [k, mapper(v)]
        ));
        return{
            filteredObject: no,
            keysKept: Object.keys(no).length,
            keysFilteredOut: Object.keys(o).length - Object.keys(no).length
        }
    };
}

// const isNumberValue = (key, value) => typeof value === "number";
// const increment = (val) => (typeof val === "number" ? val + 1 : val);

// const filterAndIncrementNumbers = createCurriedFilterAndMap(
//     isNumberValue,
//     increment,
// );

// const inputObject = {
//     name: "Alice",
//     age: 25,
//     score: 99,
//     active: true,
// };

// const result = filterAndIncrementNumbers(inputObject);

// console.log(result);