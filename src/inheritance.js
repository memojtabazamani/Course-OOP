"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Shape {
    width;
    length;
    constructor(width, length) {
        this.width = width;
        this.length = length;
    }
    calculateArea() {
        console.log("Area");
    }
    calculatePerimeter() {
        console.log("Perimeter");
    }
}
class Rectangle extends Shape {
    constructor(width, length) {
        super(width, length);
    }
}
const rect1 = new Rectangle(5, 10);
console.log(rect1.width);
//# sourceMappingURL=inheritance.js.map