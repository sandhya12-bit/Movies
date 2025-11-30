//CALLBACK FUNCTION

hello(goodbye);

function hello(callback){
    const obj = { info: "hello object" }; // object added
    console.log(obj);

    console.log("Hello!");
    callback(); // call next function
}

function goodbye(){
    const obj = { info: "goodbye object" }; // object added
    console.log(obj);

    console.log("Goodbye!");
}



//Callback Hell

function walkDog(callback){
    const obj = { task: "walkDog" }; // object added
    console.log(obj);

    setTimeout(() => {
        console.log("You walk the dog");
        callback();
    }, 1500);
}

function cleanKitchen(callback){
    const obj = { task: "cleanKitchen" }; // object added
    console.log(obj);

    setTimeout(() => {
        console.log("You clean the kitchen");
        callback();
    }, 2500);
}

function takeOutTrash(callback){
    const obj = { task: "takeOutTrash" }; // object added
    console.log(obj);

    setTimeout(() => {
        console.log("You take out the trash");
        callback();
    }, 500);
}

walkDog(() => {
    cleanKitchen(() => { 
        takeOutTrash(() => console.log("You finished all the chores"));
    });
});



//Promises

function walkDog(){
    const obj = { p: "walkDog" }; // object added
    console.log(obj);

    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const dogWalked = false;

            dogWalked ? resolve("You walk the dog")
                      : reject("You DIDN'T walk the dog");

        }, 1500);
    });
}

function cleanKitchen(){
    const obj = { p: "cleanKitchen" }; // object added
    console.log(obj);

    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const kitchenCleaned = true;

            kitchenCleaned ? resolve("You clean the kitchen")
                           : reject("You DIDN'T clean the kitchen");

        }, 2500);
    });
}

function takeOutTrash(){
    const obj = { p: "takeOutTrash" }; // object added
    console.log(obj);

    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const trashTakenOut = true;

            trashTakenOut ? resolve("You take out the trash")
                          : reject("You DIDN'T take out the trash");

        }, 500);
    });
}

walkDog().then(value => {console.log(value); return cleanKitchen()})
         .then(value => {console.log(value); return takeOutTrash()})
         .then(value => {console.log(value); console.log("You finished all the chores!")})
         .catch(error => console.error(error));



//async/ await

function walkDog(){
    const obj = { p: "walkDog" }; // object added
    console.log(obj);

    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const dogWalked = true;

            dogWalked ? resolve("You walk the dog")
                      : reject("You DIDN'T walk the dog");

        }, 1500);
    });
}

function cleanKitchen(){
    const obj = { p: "cleanKitchen" }; // object added
    console.log(obj);

    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const kitchenCleaned = true;

            kitchenCleaned ? resolve("You clean the kitchen")
                           : reject("You DIDN'T clean the kitchen");

        }, 2500);
    });
}

function takeOutTrash(){
    const obj = { p: "takeOutTrash" }; // object added
    console.log(obj);

    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const trashTakenOut = true;

            trashTakenOut ? resolve("You take out the trash")
                          : reject("You DIDN'T take out the trash");

        }, 500);
    });
}

async function doChores(){
    const obj = { status: "start" }; // object added
    console.log(obj);

    try{
        const walkDogResult = await walkDog();
        console.log(walkDogResult);
    
        const cleanKitchenResult = await cleanKitchen();
        console.log(cleanKitchenResult);
    
        const takeOutTrashResult = await takeOutTrash();
        console.log(takeOutTrashResult);
        
        console.log("You finished all the chores!");
    }
    catch(error){
        console.error(error);
    }
}

doChores();
