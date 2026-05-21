function flattenAndMap(obj, mapper) {
    const flatten = (o) => {
        return Object.entries(o).flatMap(
            ([k, v]) => typeof v !== 'object' || Array.isArray(v) || v === null ?
                [[k, v]] :
                flatten(v).map(([key, value]) => [`${k}.${key}`, value])
        );
    }
    const flattened = flatten(obj).map(
        ([k, v]) => [k, Array.isArray(v) ? v.map(mapper) : mapper(v)]
    );
    return {
        flattened: Object.fromEntries(flattened),
        originalKeysCount: flattened.length,
        transformedKeysCount: flattened.length,
    };
}

// const nestedObj = {
//   user: {
//     name: "Alice",
//     address: {
//       city: "Wonderland",
//       zip: 12345,
//     },
//   },
//   meta: {
//     roles: ["admin", "editor"],
//     active: true,
//   },
// };

// const toUpperCaseStrings = (value) =>
//   typeof value === "string" ? value.toUpperCase() : value;

// const result = flattenAndMap(nestedObj, toUpperCaseStrings);

// console.log(result);