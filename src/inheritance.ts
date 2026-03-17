class Shape {
    constructor(
        public width: number,
        public length: number,
    ) {}

    calculateArea() {
        console.log("Area")
    }

    calculatePerimeter() {
        console.log("Perimeter")
    }

    // private test() {
    //     console.log("Test")
    // }
}

class Rectangle extends Shape {
    constructor(width: number, length: number, public color: string) {
        super(width, length);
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
    // override test() {
    //     console.log("Test from [Rectangle] Class");
    // }
}

const rect1 = new Rectangle(5, 10, "red");
console.log(rect1.calculateArea());
console.log(rect1.calculatePerimeter());
// console.log(rect1.test())