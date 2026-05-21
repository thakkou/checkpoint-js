function deepClone(obj) {
    return Array.isArray(obj) ?
        obj.map(e => typeof e === 'object' && e !== null ? deepClone(e) : e) :
        Object.fromEntries(Object.entries(obj).map(
            ([k, v]) => [k, typeof v === 'object' && v !== null ? deepClone(v) : v]
        ));
}

// const original = {
//   name: "Alice",
//   age: 25,
//   hobbies: ["reading", "gaming"],
//   address: {
//     city: "Wonderland",
//     zip: 12345,
//   },
// };

// const cloned = deepClone(original);

// cloned.name = "Bob";
// cloned.hobbies.push("chess");
// cloned.address.city = "Nowhere";

// console.log(original);
// console.log(cloned);