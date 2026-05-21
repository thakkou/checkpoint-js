function flattenObject(obj) {
    return Object.fromEntries(
        Object.entries(obj).flatMap(
            ([k, v]) => typeof v === 'object' && v !== null ?
                Object.entries(flattenObject(v)).map(([key, val]) => [`${k}.${key}`, val]) :
                [[k, v]]
        )
    );
}

const obj = {
  a: 1,
  b: { c: 2, d: { e: 3 } },
  f: [4, 5, { g: 6 }],
};

const flattened = flattenObject(obj);
console.log(flattened);