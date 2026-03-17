"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Category;
(function (Category) {
    Category["Hygene"] = "Hygene";
    Category["Digital"] = "Digital";
})(Category || (Category = {}));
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
class Product {
    title;
    price;
    discount;
    category;
    stock;
    constructor(title, price, discount, stock, category) {
        this.title = title;
        this.price = price;
        this.discount = discount;
        this.category = category;
        this.stock = stock;
    }
    getStock() {
        return this.stock;
    }
    getFinalPrice() {
        const discountedAmount = (this.price * this.discount) / this.stock;
        return this.price - discountedAmount;
    }
}
const prod1 = new Product("Pen", 2000, 20, 1, Category.Hygene);
const finalPrice = prod1.getFinalPrice();
console.log(finalPrice);
console.log(prod1.getStock());
// prod1.category = Category.Digital;
//# sourceMappingURL=oop.js.map