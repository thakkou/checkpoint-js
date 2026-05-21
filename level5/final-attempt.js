function FinalAttempt(callback, count) {
    const f = (...args) => new Promise(
        (resolve, reject) => {
            callback(...args).then(resolve).catch(err => {
                if (--count === 0) resolve("Final Attempt Fail");
                resolve(f(...args));
            });
        }
    );
    return f;
}

const unreliableAsyncFunction = async (param) => {
    if (Math.random() > 0.7) {
        return `Success with ${param}`;
    }
    throw new Error("Failure");
};

const finalAttempt = FinalAttempt(unreliableAsyncFunction, 3);

finalAttempt("test")
    .then((result) => console.log(result))
    .catch((err) => console.error(err));