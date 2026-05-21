function animal(
    name,
    maxSpeed,
    maxSpeedRange,
    midSpeed,
    midSpeedRange,
    speed,
    distance,
) {
    return new Promise(resolve => {
        const delay = distance <= maxSpeedRange ?
            distance / maxSpeed :
            distance <= maxSpeedRange + midSpeedRange ?
                maxSpeedRange / maxSpeed + (distance - maxSpeedRange) / midSpeed :
                maxSpeedRange / maxSpeed + midSpeedRange / midSpeed + (distance - maxSpeedRange - midSpeedRange) / speed;
        setTimeout(() => { resolve(name) }, delay);
    });
}

function zooRace(animals) {
    return Promise.race(animals);
}

const rabbit = animal("Rabbit", 20, 50, 10, 100, 5, 200);
const turtle = animal("Turtle", 5, 20, 3, 50, 1, 200);
const cheetah = animal("Cheetah", 30, 80, 15, 100, 10, 200);

zooRace([rabbit, turtle, cheetah]).then((winner) => {
    console.log(`The winner is: ${winner}`);
});