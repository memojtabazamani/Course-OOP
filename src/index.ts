// Tuple
let user: [string, number] = ["Arash", 34]

// Enum
const enum UserType {
    Admin = "Admin", User = "User", CopyWriter = "CopyWriter"
}

console.log(UserType.Admin)
console.log(UserType.User)
console.log(UserType.CopyWriter)

// Object
const newUser: {readonly id:number, name: string, type: UserType} = {
    id: 1,
    name: "Arash",
    type: UserType.User,
}

// newUser.type = "Test"; TYPE ERROR !
// newUser.age = 23; TYPE ERROR !
newUser.id = 2;