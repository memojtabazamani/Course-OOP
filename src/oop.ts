const enum Category {
    Hygene = 'Hygene',
    Digital = 'Digital',
}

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


    constructor(public title: string,
                public price: number,
                public discount: number,
                readonly category: Category,
                private readonly _stock: number,

                // After Of all parameters ( Optional Parameters )
                public image?: string,
    ) {
    }

    // getStock(): number {
    //     return this._stock;
    // }

    // Getter
    get stock(): number {
        return this._stock;
    }

    // Setter
    set stock(newStock: number) {
        if(newStock >= 0) {
            this.stock = newStock;
        } else {
            throw new Error("Invalid stock number");
        }
    }


    getFinalPrice() {
        const discountedAmount =
            (this.price * this.discount) / this._stock;

        return this.price - discountedAmount;
    }
}

const prod1 = new Product("Pen", 2000, 20, 1, Category.Hygene);
const finalPrice = prod1.getFinalPrice();
console.log(finalPrice);
console.log(prod1.stock);
prod1.stock = 2;
console.log(prod1.stock);
// prod1.category = Category.Digital;