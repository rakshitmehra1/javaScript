// const { use } = require("react");

function sayname(){
    console.log("h");
    console.log("e");
    console.log("l");
    console.log("l");
    console.log("o");
 
}
// sayname  //this is use to give refernce of function
sayname() //use to execute it
function add2num(n1,n2){ //here in bracket we give parameter
    let result=n1+n2
    return result //use to return value not a print statement ie we can store this in varaiable

}

// another method to return without result variable ie return n1+n2

const result=add2num(3,5)
console.log(result);
// statement after return in function dont execute
 function usernmessage(username="default value"){
    return `${username} just logged in`
 }

// console.log(usernmessage("rakshit"));
// console.log(usernmessage()); //it should give undefined in username
// we can pass default parameter in function


function calculateCartPrice(val1,val2,...num1){
    return num1
}
// ... this is operator which can be use as both spread and rest according to situation
// rest operator combine all argument into array
// val1 ,val2 will get first 2 positional arg and then rest are store as array in num1
console.log(calculateCartPrice(200,400,676,545,7656,6678,767));

// object as argument in function
function Objectfun(anyobject){
    console.log(`username is ${anyobject.username} and email is ${anyobject.email}`)
}

const user={
    username:"rakshit",
    email:"r@gmail.com"
}
Objectfun(user)
// we can also use array as parameter similar to object
