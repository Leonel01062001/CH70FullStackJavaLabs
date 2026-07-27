

// Type your code below this line!
/*function Car(model, year, colour, numberOfDoors, mileage, isEngine, isElectric) {
    this.model = model;
    this.year = year;
    this.colour = colour;
    this.numberOfDoors = numberOfDoors;
    this.mileage = mileage;
    this.isEngine = isEngine;
    this.isElectric = isElectric;
}*/
function Car(inputList) {
    this.model = inputList[0];
    this.year = inputList[1];
    this.colour = inputList[2];
    this.numberOfDoors = inputList[3];
    this.mileage = inputList[4];
    this.isEngine = inputList[5];
    this.isElectric = inputList[6];
}

const caracteristics = process.argv.slice(2);

let car1 = new Car(caracteristics);

console.log(car1);

// Type your code above this line!

