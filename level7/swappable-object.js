function swappableObject(obj) {
  return new Proxy(obj, {
    get(target, prop) {
        if (prop in target) return target[prop];
        return Object.fromEntries(Object.entries(target).map(([k, v]) => [v, k]))[prop];
    }
  });
}

const obj = swappableObject({ a: "apple", b: "banana" });

console.log(obj.a); // "apple"
console.log(obj.apple); // "a"
console.log(obj.b); // "banana"
console.log(obj.banana); // "b"