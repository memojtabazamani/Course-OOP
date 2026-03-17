// OOP
const rectangle = {
    width: 10,
    length: 20,

    calculatedArea() {
        return this.length * this.width;
    },

    calculatePerimeter() {
        return (
            this.length + this.width
        ) * 2;
    }

}

// Functional Programming
const recWidth = 10;
const rectLength = 10;

const calculatedArea = (length: number, width: number) => {
    return length * recWidth;
}

const calculatePerimeter = (length: number, width: number) => {
    return (length + width) * 2;
}