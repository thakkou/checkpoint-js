async function sleepBreaker(delay, breaker) {
    return await Promise.race([
        new Promise(resolve => { setTimeout(resolve, delay) }),
        breaker(),
    ]);
}

const breaker = async () => {
    await new Promise((res) => setTimeout(res, 1000));
    return true;
};

sleepBreaker(100, breaker).then(() => {
    console.log("Wake up!");
});