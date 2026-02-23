function addtwo(num){
    num.toUpperCase(); //use of 'any' type, which allows any method to be called on the variable without type checking. This can lead to runtime errors if the method does not exist on the actual type of the variable.
    return num + 2;
}
addtwo(2)

function addone (num : number){
    return num + 1;
}
addone(2);

function getUpperCase(val){
    return val.toUpperCase();
}
getUpperCase(5);

function signUpUser(name, email, password){
    console.log("Signing up user with name: " + name + ", email: " + email);
}
signUpUser(1,2,3);


let loggedInUser = (name: String, isLogged: Boolean, age: number) => {}
loggedInUser("Shraddha", true);
let loggedInUser2 = (name: String, isLogged: Boolean, age: number= 22) => {}
loggedInUser2("Shraddha", true);

export{};