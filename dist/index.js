"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const convertDistance = (value) => {
    if (typeof value === 'number') {
        return value * 1.6;
    }
    else {
        return +value * 1.6;
    }
};
convertDistance("2");
// Intersection Types
const machine = {
    wash() {
        console.log('wash');
    },
    dry() {
        console.log('dry');
    }
};
console.log(machine);
const user = {
    sayHello() {
        console.log('sayHello');
    },
    sayBye() {
        console.log('sayBye');
    }
};
console.log(user.sayHello());
//# sourceMappingURL=index.js.map