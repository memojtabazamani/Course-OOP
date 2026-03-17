class Person {
    public name: string;
    public age: number;
    private readonly _salary: number;

    constructor(name: string, age: number, _salary: number) {
        this.name = name;
        this.age = age;
        this._salary = _salary;
    }

    get showInfo() {
        return {
            "name": this.name,
            "age": this.age,
            "salary": this._salary
        }
    }

    // getter & setter for _salary
    get salary(): number {
        return this._salary;
    }

    set salary(value: number) {
        this._salary = value;
    }
}

const jhonDoe = new Person("Jhon", 24, 69000);
const goodJob = false;
if (goodJob) {
    jhonDoe.salary += 5000;
} else {
    jhonDoe.salary -= 5000;
}
console.log(jhonDoe.showInfo)