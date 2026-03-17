const convertDistance = (value: number | string): number => {
    if (typeof value === 'number') {
        return value * 1.6;
    } else {
        return +value * 1.6
    }
}

convertDistance("2");

type Washer = { wash: () => void };
type Dryer = { dry: () => void };

// Intersection Types
const machine: Washer & Dryer = {
    wash() {
        console.log('wash')
    },

    dry() {
        console.log('dry')
    }
}
console.log(machine);

type Admin = { sayHello: () => void };
type Supplier = { sayBye: () => void };

const user: Admin & Supplier = {
    sayHello() {
        console.log('sayHello')
    },
    sayBye() {
        console.log('sayBye')
    }
}
console.log(user.sayHello())

type OrderStatus = "pending" | "completed";
type Order = {
    price: number,
    status: OrderStatus
}

const order: Order = {
    price: 1000,
    status: "pending"
}