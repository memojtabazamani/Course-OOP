type statusType = "off" | "on" | "standby";

type MachineObject = {
    status: statusType,
    name: string,
}

const readyToWork: MachineObject = {
    status: "off",
    name: "Jet",
}

console.log("The " + readyToWork.name + " status is " + readyToWork.status);
