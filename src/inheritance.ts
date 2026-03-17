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
}

class Rectangle extends Shape {
    constructor(width: number, length: number, public color: string) {
        super(width, length);
    }

    getColor() {
        return this.color;
    }
}

const rect1 = new Rectangle(5, 10, "red");
console.log(rect1);