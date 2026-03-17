"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Tuple
let user = ["Arash", 34];
// Enum
var UserType;
(function (UserType) {
    UserType[UserType["Admin"] = 0] = "Admin";
    UserType[UserType["User"] = 1] = "User";
    UserType[UserType["CopyWriter"] = 2] = "CopyWriter";
})(UserType || (UserType = {}));
console.log(UserType.Admin);
console.log(UserType.User);
console.log(UserType.CopyWriter);
//# sourceMappingURL=index.js.map