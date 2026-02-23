"use strict";
// Types:
// 1. Number: Represents both integer and floating-point numbers. Example: let age: number = 22;
// 2. String: Represents text. Example: let name: string = "Shraddha";
// 3. Boolean: Represents true or false values. Example: let isStudent: boolean = true;
// 4. Array: Represents a collection of values of the same type. Example: let numbers: number[] = [1, 2, 3];
// 5. Tuple: Represents an array with a fixed number of elements of different types. Example: let person: [string, number] = ["Shraddha", 22];
// 6. Enum: Represents a set of named constants. Example: enum Color { Red, Green, Blue };
// 7. Any: Represents any type of value. Example: let randomValue: any = "Hello";
// 8. Void: Represents the absence of a value, typically used for functions that do not return anything. Example: function greet(): void { console.log("Hello"); }
// 9. Null and Undefined: Represent the absence of a value or an uninitialized
Object.defineProperty(exports, "__esModule", { value: true });
var age;
age = "22";
age = 4;
age.toLowerCase();
var age1;
age1 = 3;
age1 = "twenty";
age1 = true;
var isLoggedIn;
isLoggedIn = "true";
isLoggedIn = false;
isLoggedIn.toUpperCase();
//Typescript is smart enough to infer the type of a variable based on its initial value. For example, if you declare a variable and assign it a string value, TypeScript will infer that the variable is of type string. This means that you can use string methods on that variable without explicitly declaring its type.
//DONT USE any
// any type can be assigned to any variable, and it can be used to opt-out of type checking. However, using any defeats the purpose of TypeScript's type system and can lead to runtime errors. It's generally recommended to avoid using any and instead use specific types or type assertions when necessary.
// any with noImplicitAny: If you have the noImplicitAny compiler option enabled, TypeScript will raise an error if it cannot infer the type of a variable and it defaults to any. This encourages you to explicitly declare the types of your variables, which can help catch potential errors early in the development process.
var hello;
function getHello() {
    return "hello";
}
hello = getHello();
var greeting;
function getGreeting() {
    return true;
}
greeting = getGreeting();
