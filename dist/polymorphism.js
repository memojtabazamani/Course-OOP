"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Machine {
    title;
    year;
    speed;
    color;
    _millage;
    static _quantity = 0;
    constructor(title, year, speed, color, _millage) {
        this.title = title;
        this.year = year;
        this.speed = speed;
        this.color = color;
        this._millage = _millage;
        Machine._quantity++;
    }
    get showFullInfoOfMachine() {
        return "The " + this.title + " Made in " + this.year +
            ". And its speed is " + this.speed + ". And Millage is " + this._millage;
    }
    get ageOfMachine() {
        const _n = new Date().getFullYear();
        return _n - this.year;
    }
    set millage(value) {
        if (value < 0) {
            throw new Error("Millage is less than 0");
        }
        this._millage = value;
    }
    static get quantity() {
        return Machine._quantity;
    }
}
class ElectricCar extends Machine {
    constructor(title, year, speed, color, millage) {
        super(title, year, speed, color, millage);
    }
}
const ford = new Machine("Ford S", 1998, 110, "red");
ford.millage = 15;
const bugatti = new Machine("Bugatti", 2020, 350, "red");
bugatti.millage = 9;
console.log(Machine.quantity);
const teslaModels = new ElectricCar("Tesla Model S", 2025, 320, 'gray', 10000);
teslaModels.showFullInfoOfMachine;
//# sourceMappingURL=polymorphism.js.map