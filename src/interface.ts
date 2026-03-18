interface Shape {
    calculateArea(): number;

    calculatePerimeter(): number;

}

interface Color {
    color: string;

    getColor(): string;
}

class Square implements Shape, Color {
    constructor(public color: string, public size: number) {}

    getColor(): string {
        return this.color ;
    }

    calculateArea(): number {
        return this.size * this.size;
    }

    calculatePerimeter(): number {
        return this.size / this.size;
    }
}

const square1 = new Square('red', 10);
console.log(square1.getColor());