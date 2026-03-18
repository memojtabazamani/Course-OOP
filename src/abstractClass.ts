abstract class Shape {
    constructor(public color: string) {
    }

    abstract calculateArea(): number

    abstract calculatePerimeter(): number
}

class Rectangle extends Shape {
    constructor(
        public width: number,
        public length: number,
        color: string) {
        super(color);
    }

    getColor() {
        return this.color;
    }

    override calculateArea() {
        console.log("Area From [Rectangle] Class");
        return this.width * this.length;
    }

    override calculatePerimeter() {
        console.log("Perimeter From [Rectangle] Class")
        return (this.width * this.length) * 2;
    }
}

class Square extends Shape {
    constructor(
        public size: number,
        color: string) {
        super(color);
    }

    getColor() {
        return this.color;
    }

    override calculateArea() {
        console.log("Area From [Square] Class");
        return this.size * this.size;
    }

    override calculatePerimeter() {
        console.log("Perimeter From [Square] Class")
        return (this.size * 4);
    }
}

const rect1 = new Rectangle(5, 10, "red");
console.log(rect1.calculateArea());
console.log(rect1.calculatePerimeter());
// console.log(rect1.test())