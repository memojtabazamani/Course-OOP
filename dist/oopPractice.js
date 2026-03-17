"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Machine {
    title;
    year;
    speed;
    _millage;
    static _quantity = 0;
    constructor(title, year, speed, _millage) {
        this.title = title;
        this.year = year;
        this.speed = speed;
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
const ford = new Machine("Ford S", 1998, 110);
ford.millage = 15;
const bugatti = new Machine("Bugatti", 2020, 350);
bugatti.millage = 9;
console.log(Machine.quantity);
// console.log(ford.showFullInfoOfMachine);
// console.log(ford.ageOfMachine);
// class Circle {
//     static pi = 3.14;
//     constructor(public radius: number) {
//     }
//
//     getArea() {
//         return this.radius * Circle.pi;
//     }
// }
// const circ1 = new Circle(10);
// console.log(circ1);
//# sourceMappingURL=oopPractice.js.map