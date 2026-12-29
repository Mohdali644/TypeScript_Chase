"use strict";
//-----------------------------------  Interfaces  -------------------------------//
Object.defineProperty(exports, "__esModule", { value: true });
//--it is a interface we use this to specify the obj structure obj should follow this structure--//
// interface User {
//     name: string,          //--here we define the parameter (obj) structure--//
//     email: string,
//     password: string,
//     gender?: string            //?--we use question marks for options that is optional like gender we can declare it in the obj down or not
// }
//--function specifying the parameter as obj and that parameter should follow (User) structure--//
//--specified in the interface as name, email, password and gender?--//
// function abcd(obj: User) {
// }
//--here we are calling the function--//
// abcd({name: "Ali", email: "Ali64@gmail.com", password: "Ali123"})
//-------------------------------------  Interface Extending  -----------------------------//
// interface User {
//   name: string;
//   email: string;
//   password: string;
// }
// interface Admin extends User {
//   admin: boolean;
// }
// function abcd(obj: Admin) {
//-- we have passed the Admin instead of User because the Admin
//--inherits values from parent that is User
//}
//------------------------------------  Type Aliases  -------------------------------//
// type arg = string | null;  //--we specify type name here we can name anything for the type name
//                            //--the one we gave (arg) like & that type we can use it in our function 
//                            //--parameter where obj is--//
// function abcd(obj: arg) {
// }
// abcd("harsh")
//--------------------------------------------------------------------------------------//
//--classes and objects--//
class Device {
    name = "samsung";
    category = "mobiles";
    model = "S27 ultra";
}
let d1 = new Device();
let d2 = new Device();
//# sourceMappingURL=indexA2.js.map