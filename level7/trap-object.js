function trapObject(obj, fn) {
    return new Proxy(obj, {
        get(target, prop) {
            fn('get', prop, target[prop]);
            if (typeof target[prop] === 'object' && target[prop] !== null)
                return trapObject(target[prop], fn); // deep proxying
            return target[prop];
        },
        set(target, prop, value) {
            fn('set', prop, target[prop], value);
            if (typeof value === 'object' && value !== null)
                value = trapObject(value, fn); // deep proxying
            target[prop] = value;
            return true;
        }
    });
}

// const logger = (action, key, value, newValue) => {
//   if (action === "get") {
//     console.log(`Accessed ${key}: ${value}`);
//   } else if (action === "set") {
//     console.log(`Modified ${key}: ${value} → ${newValue}`);
//   }
// };

// const obj = trapObject({ name: "Alice", age: 25 }, logger);

// console.log(obj.name); // Logs: Accessed name: Alice
// obj.age = 30; // Logs: Modified age: 25 → 30
// console.log(obj.age); // Logs: Accessed age: 30