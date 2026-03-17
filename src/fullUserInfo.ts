interface BasicInfo {
    id: number;
    name: string;
}
interface ContactInfo {
    email: string;
    phone: string;
}
interface FullUser extends BasicInfo, ContactInfo {

}

const user: FullUser = {
    id: 1,
    name: "Jhon",
    email: "Jhon@gmail.com",
    phone: "09999"
}

console.log(user);