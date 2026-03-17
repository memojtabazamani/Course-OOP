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
    color;
    constructor(width, length, color) {
        super(width, length);
        this.color = color;
    }
    getColor() {
        return this.color;
    }
    calculateArea() {
        console.log("Area From [Rectangle] Class");
        return this.width * this.length;
    }
    calculatePerimeter() {
        console.log("Perimeter From [Rectangle] Class");
        return (this.width * this.length) * 2;
    }
}
const rect1 = new Rectangle(5, 10, "red");
console.log(rect1.calculateArea());
console.log(rect1.calculatePerimeter());
// console.log(rect1.test())
//# sourceMappingURL=inheritance.js.map