const enum ProductTypes {
    Digital = 'Digital',
    Food = 'Food',
    Art = 'Art'
}

class MainProduct {
    private static _discount = 0;

    constructor(public title: string, public brand: string, private readonly _price: number, private readonly _quantity: number, public description: string, public image?: string) {
    }

    get price(): number {
        return this._price;
    }

    set price(value: number) {
        if (!(value >= 0)) {
            throw new Error('Value must be positive integer');
        }
        this._price = value;
    }

    static get discount(): number {
        return MainProduct._discount;
    }

    static set discount(value: number) {
        if (!(value >= 0)) {
            throw new Error('Value must be positive integer');
        }
        MainProduct._discount = value;
    }

    get showInfo() {
        return {
            title: this.title,
            brand: this.brand,
            price: this._price,
            description: this.description,
            image: this.image,
            quanity: this._quantity
        }
    }

    get calculatedPrice() {
        const discAcmount = (this._price * MainProduct.discount) / 100;
        return this._price - discAcmount
    }
}

class foodProduct extends MainProduct {
    constructor(title: string, description: string, _price: number, brand: string, _quantity: number, image?: string) {
        super(title, brand, _price, _quantity, description, image);
    }
}

class DigitalProduct extends MainProduct {
    constructor(title: string, description: string, _price: number, brand: string, _quantity: number,  public batteryCapacity: number, image?: string) {
        super(title, brand, _price, _quantity, description, image, batteryCapacity);
    }

    override get showInfo():object {
        const newInfo = {
            ...super.showInfo,
            batteryCapacity: this.batteryCapacity
        }
        return newInfo;
    }
}

class ArtProduct extends MainProduct {
    private static _maximumDiscount:number = 100000;
    constructor(title: string, description: string, _price: number, brand: string, _quantity: number,  public author: string, image?: string) {
        super(title, brand, _price, _quantity, description, image, author);
    }

    override get showInfo() {
        const newInfo = {
            ...super.showInfo,
            author: this.author
        }
        return newInfo;
    }

    static get maximumDiscount() {
        return ArtProduct._maximumDiscount
    }

    static set maximumDiscount(newMaximumDiscount: number) {
        if(newMaximumDiscount >= 0) {
            ArtProduct._maximumDiscount = newMaximumDiscount;
        } else {
            throw new Error("Value must be positive integer");
        }
    }

    override get finalPrice() {
        const discAcmount = (this._price * MainProduct.discount) / 100;

        if(discAcmount <= ArtProduct.maximumDiscount) {
            return this.price - discAcmount
        } else {
            return this.price - ArtProduct.maximumDiscount;
        }

        return this._price - discAcmount
    }
}

MainProduct.discount = 10;

const rice = new foodProduct("Rice", "White Rice", 25000, "Tarem", 3)
console.log(rice.calculatedPrice)

const mobile = new DigitalProduct("A02", "Samsung", 50000, "Samsung", 1, 2500)
console.log(mobile.showInfo)

const paint = new ArtProduct("Monaliza", "Monaliza art", 7850000, "Davinichi", 1, "Davinichi");
console.log(paint.showInfo);