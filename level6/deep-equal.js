function deepEqual(obj1, obj2) {
    if (typeof obj1 !== 'object' || obj1 === null)
        return obj1 === obj2;
    else if (Array.isArray(obj1) && Array.isArray(obj2)) {
        return obj1.length === obj2.length &&
            obj1.every((e, i) => deepEqual(e, obj2[i]));
    } else {
        const keys1 = Object.keys(obj1), keys2 = Object.keys(obj2);
        return keys1.length === keys2.length &&
            keys1.every((k, i) => k === keys2[i] && deepEqual(obj1[k], obj2[k]));
    }
}

const objA = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

const objB = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

const objC = {
  name: "Alice",
  age: 25,
  hobbies: ["reading", "gaming", "chess"],
  address: {
    city: "Wonderland",
    zip: 12345,
  },
};

console.log(deepEqual(objA, objB)); // true
console.log(deepEqual(objA, objC)); // false