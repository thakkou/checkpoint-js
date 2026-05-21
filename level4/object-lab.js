function mergeAndTransform(objects, transforms) {
    let overwritten = 0;
    const newObj = objects.reduce(
        (acc, o) => {
            Object.entries(o).forEach(([k, v]) => {
                if (k in acc) overwritten++;
                acc[k] = v;
            });
            return acc;
        }
    , {});
    return {
        finalObject: transforms.reduce((acc, f) => f(acc), newObj),
        transformationsCount: transforms.length,
        keysAdded: Object.keys(newObj).filter(k => !(k in objects[0])).length,
        keysOverwritten: overwritten, // Object.entries(newObj).filter(([k, v]) => k in objects[0] && v !== objects[0][k]).length
    };
}

// const objArray = [{ a: 1, b: 2 }, { b: 3, c: 4 }, { d: 5 }];

// const transforms = [
//     (obj) => ({ ...obj, a: obj.a * 10 }),
//     (obj) => {
//         const { b, ...rest } = obj;
//         return rest;
//     },
//     (obj) => (obj.e ? obj : { ...obj, e: "newKey" }),
// ];

// const result = mergeAndTransform(objArray, transforms);

// console.log(result);