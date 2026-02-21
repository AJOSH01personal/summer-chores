console.log("=== Summer Chores Program [Promises Version] ===");

const MOW_TIME = 2000;
const WEED_TIME = 1500;
const TRIM_TIME = 1000;
const WOOD_TIME = 2500;
const WATER_TIME = 500;

function staysAwake() {
    return Math.random() > 0.3;
}

function mowYard(name) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(`${name} mowed the yard.`);
            resolve();
        }, MOW_TIME);
    });
}

function weedEat(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (staysAwake()) {
                console.log(`${name} finished using the weed eater.`);
                resolve();
            } else {
                reject(`${name} fell asleep after mowing the yard.`);
            }
        }, WEED_TIME);
    });
}

function trimHedges(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (staysAwake()) {
                console.log(`${name} finished trimming the hedges.`);
                resolve();
            } else {
                reject(`${name} fell asleep after weed eating the yard.`);
            }
        }, TRIM_TIME);
    });
}

function collectWood(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (staysAwake()) {
                console.log(`${name} finished collecting the wood.`);
                resolve();
            } else {
                reject(`${name} fell asleep after trimming the hedges.`);
            }
        }, WOOD_TIME);
    });
}

function waterGarden(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (staysAwake()) {
                console.log(`${name} finished watering the garden.`);
                resolve();
            } else {
                reject(`${name} fell asleep after collecting the wood.`);
            }
        }, WATER_TIME);
    });
}

function doSummerChores(name) {
    mowYard(name)
        .then(() => weedEat(name))
        .then(() => trimHedges(name))
        .then(() => collectWood(name))
        .then(() => waterGarden(name))
        .then(() => console.log(`${name} finished all their chores!`))
        .catch(err => console.log(err));
}

doSummerChores("John");
