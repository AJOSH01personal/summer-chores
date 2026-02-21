//Header text for program:
console.log("=== Summer Chores Program [Callback Version] ===");

//Time constants for each task:
const MOW_TIME = 2000;
const WEED_TIME = 1500;
const TRIM_TIME = 1000;
const WOOD_TIME = 2500;
const WATER_TIME = 500;

// const SOME_TIME = 1111;

//If the person does something else as an additional task. Then we can insert the task into the callback chain in the doSummerChores() function.
//This is extra and uneeded but if we want to simulate for other tasks we can do so.

// function doSomethingElse(name, callback) {
//     setTimeout(() => {
//         console.log(`${name} did something else.`);
//         callback();
//     }, SOME_TIME);
// }

//Wake Chance function which determines the probability of the person awake for the task.
function staysAwake() {
    return Math.random() > 0.3; // 70% chance to stay awake 
}

//The mowYard function uses both the name and callback params to print the name of the person and the mowing task with the MOW_TIME constant mapped to the setTimeout() method.
function mowYard(name, callback) {
    setTimeout(() => {
        console.log(`${name} mowed the yard.`);
        callback();
    }, MOW_TIME);
}

// From here on out all tasks are iteratively repeated with the preceding task printed if the user does not finish the task and falls asleep. 
// The functions from weedEat to waterGarden each have a conditional. 
// If the condition for the staysAwake() function resolves then the task finished is outputted and the callback function is called proceeding onto the next task.
// If the condition fails to resolve then the output prints the person's name for falling asleep for the preceding task.

function weedEat(name, callback) {
    setTimeout(() => {
        if (staysAwake()) {
            console.log(`${name} finished using the weed eater.`);
            callback();
        } else {
            console.log(`${name} fell asleep after mowing the yard.`);
        }
    }, WEED_TIME);
}

function trimHedges(name, callback){
    setTimeout(()=> {
        if(staysAwake()) {
            console.log(`${name} finished trimming the hedges.`);
            callback();
        } else {
             console.log(`${name} fell asleep after weed eating the yard.`);
        }
    }, TRIM_TIME);

}

function collectWood(name, callback){
    setTimeout(()=> {
        if(staysAwake()) {
            console.log(`${name} finished collecting the wood.`);
            callback();
        } else {
             console.log(`${name} fell asleep after trimming the hedges.`);
        }
    }, WOOD_TIME);

}

function waterGarden(name, callback){
    setTimeout(()=> {
        if(staysAwake()) {
            console.log(`${name} finished watering the garden.`);
            callback();
        } else {
             console.log(`${name} fell asleep after collecting the wood.`);
        }
    }, WATER_TIME);

}


// the doSummerChores function has all the task functions for the person which they complete in order. 
// Once the tasks have been completed the output prints with the user's name with a closing message that all tasks have been completed.
function doSummerChores(name) {
    mowYard(name, () => {
        weedEat(name, () => {
            trimHedges(name, () => {
                collectWood(name, () => {
                    waterGarden(name, () => {
                        console.log(`${name} finished all their chores!`);
                    });
                });
            });
        });
    });
}

//Ending the program is the doSummerChores() function call with a person's name i.e. John in this case.
doSummerChores("John");


