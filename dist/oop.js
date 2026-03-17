"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    length;
    constructor(width, length) {
        this.width = width;
        this.length = length;
    }
    calculatedArea() {
        return this.length * this.width;
    }
}
const rect1 = new Rectangle(5, 10);
const rect2 = new Rectangle(50, 20);
console.log(rect1.calculatedArea());
console.log(rect1);
console.log(rect2.calculatedArea());
console.log(rect2);
//# sourceMappingURL=oop.js.map