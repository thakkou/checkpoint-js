function deepFind(obj, path) {
    if (typeof obj !== 'object' || obj === null || Array.isArray(obj))
        throw Error('Input must be a non-null object')
    else if (typeof path !== 'string')
        throw Error('Path must be a string')
    const endpoints = path.split('.')
    let src = obj;
    for (const endpoint of endpoints) {
        src = src[endpoint];
        if (src === undefined || src === null)
            return src;
    }
    return src;
}

// const obj = {
//   user: {
//     profile: {
//       name: "Alice",
//       details: {
//         age: 25,
//         hobbies: ["reading", "gaming"],
//       },
//     },
//   },
// };

// console.log(deepFind(obj, "user.profile.name")); // "Alice"
// console.log(deepFind(obj, "user.profile.details.age")); // 25
// console.log(deepFind(obj, "user.profile.details.hobbies.1")); // "gaming"
// console.log(deepFind(obj, "user.profile.address.city")); // undefined