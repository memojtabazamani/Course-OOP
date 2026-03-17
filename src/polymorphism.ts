class Machine {
    private static _quantity = 0;

    constructor(
        public title: string,
        public year: number,
        public speed: number,
        public color: string,
        private _millage?: number,
    ) {
        Machine._quantity++;
    }

    get showFullInfoOfMachine(): string {
        return "The " + this.title + " Made in " + this.year +
            ". And its speed is " + this.speed + ". And Millage is " + this._millage;
    }

    get ageOfMachine(): number {
        const _n = new Date().getFullYear();
        return _n - this.year
    }

    get millage(): number {
        return this._millage
    }

    set millage(value: number) {
        if (value < 0) {
            throw new Error("Millage is less than 0");
        }
        this._millage = value;
    }

    static get quantity(): number {
        return Machine._quantity;
    }
}

class ElectricCar extends Machine {
    constructor(title: string, year: number, speed: number, color: string, millage?: number, public batteryCapacity: number) {
        super(title, year, speed, color, millage, batteryCapacity);
    }

    override get showFullInfoOfMachine(): string {
        return "The " + this.title + " Made in " + this.year +
            ". And its speed is " + this.speed + ". And Millage is " + this._millage + " Battery Capacity is " + this.batteryCapacity;
    }
}

class GasCar extends Machine {
    constructor(title: string, year: number, speed: number, color: string, millage?: number, public fuel: number) {
        super(title, year, speed, color, millage, fuel);
    }
    override get showFullInfoOfMachine(): string {
        return "The " + this.title + " Made in " + this.year +
            ". And its speed is " + this.speed + ". And Millage is " + this._millage + " Fuel Capacity is " + this.fuel;
    }
}

const ford = new Machine(
    "Ford S",
    1998,
    110,
    "red"
)
ford.millage = 15;
const bugatti = new Machine(
    "Bugatti",
    2020,
    350,
    "red"
);
bugatti.millage = 9;
const teslaModels = new ElectricCar("Tesla Model S", 2025, 320, 'gray', 10000, 90);
console.log(teslaModels.showFullInfoOfMachine)
console.log(teslaModels.millage)

// Gas Car
const gasCar = new GasCar('Lamborghini', 2025, 320, 'gray', 10000, 90 );
console.log(gasCar.showFullInfoOfMachine);