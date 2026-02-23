"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addtwo(num) {
    num.toUpperCase(); //use of 'any' type, which allows any method to be called on the variable without type checking. This can lead to runtime errors if the method does not exist on the actual type of the variable.
    return num + 2;
}
addtwo(2);
function addone(num) {
    return num + 1;
}
addone(2);
function getUpperCase(val) {
    return val.toUpperCase();
}
getUpperCase(5);
function signUpUser(name, email, password) {
    console.log("Signing up user with name: " + name + ", email: " + email);
}
signUpUser(1, 2, 3);
