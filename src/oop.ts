class Rectangle {
    width: number;
    length: number;

    constructor(width: number, length: number) {
        this.width = width;
        this.length = length;
    }

    calculatedArea(): number {
        return this.length * this.width;
    }

}

const rect1 = new Rectangle(5, 10);
const rect2 = new Rectangle(50, 20);

console.log(rect1.calculatedArea());
console.log(rect1);

console.log(rect2.calculatedArea());
console.log(rect2);


class Product {
    title: string;
    price: number;
    discount: number;
    stock: number;

    constructor(title: string, price: number, discount: number, stock: number) {
        this.title = title;
        this.price = price;
        this.discount = discount;
        this.stock = stock;
    }

    getFinalPrice() {
        const discountedAmount =
            (this.price * this.discount) / this.stock;

        return this.price - discountedAmount;
    }
}

const prod1 = new Product("Pen", 2000, 20, 1);
con