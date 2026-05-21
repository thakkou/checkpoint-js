function deepFreeze(obj) {
    if (typeof obj !== 'object' || obj === null)
        throw Error('Input must be a non-null object');
    const handler = (o) => {
        Object.freeze(o);
        if (Array.isArray(o)) {
            o.forEach(e => { handler(e) });
        } else {
            Object.entries(o).forEach(([k, v]) => { handler(v) });
        }
    }
    handler(obj);
}

// let data = {
//   user: "Alice",
//   stats: {
//     score: 100,
//     achievements: ["gold", "silver"],
//   },
// };

// deepFreeze(data);

// data.user = "Bob"; // This should fail
// data.stats.score = 200; // This should fail
// data.stats.achievements[1] = "bronze"; // This should fail

// console.log(data);