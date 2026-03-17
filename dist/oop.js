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
    _stock;
    image;
    constructor(title, price, discount, category, _stock, 
    // After Of all parameters ( Optional Parameters )
    image) {
        this.title = title;
        this.price = price;
        this.discount = discount;
        this.category = category;
        this._stock = _stock;
        this.image = image;
    }
    // getStock(): number {
    //     return this._stock;
    // }
    // Getter
    get stock() {
        return this._stock;
    }
    // Setter
    set stock(newStock) {
        if (newStock >= 0) {
            this.stock = newStock;
        }
        else {
            throw new Error("Invalid stock number");
        }
    }
    getFinalPrice() {
        const discountedAmount = (this.price * this.discount) / this._stock;
        return this.price - discountedAmount;
    }
}
const prod1 = new Product("Pen", 2000, 20, Category.Digital, 3);
const finalPrice = prod1.getFinalPrice();
console.log(finalPrice);
console.log(prod1.stock);
prod1.stock = 2;
console.log(prod1.stock);
// prod1.category = Category.Digital;
//# sourceMappingURL=oop.js.map