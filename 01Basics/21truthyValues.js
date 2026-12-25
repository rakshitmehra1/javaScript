// falsy values
// 0,-0,false,"",null,undefined,NaN,BigInt 0n
// rest all are truthy values
// SOME IMPORTANT TRUTHY VALUES
// truthy
// "0","false",{},[]," ",function(){}

const username="rakshit@email"
if(username){
    console.log("email found");

    
} else{
    console.log("email not found");
    
}

const emptyObj={}
// to check whether object is empty
if(Object.keys(emptyObj).length===0){
    console.log("object is empty");
    
}
const emptyArray=[]
if(emptyArray.length===0){
    console.log("array is empty");
    
} else{
    console.log("array is not empty");
    
}

// null coalescing opeartor ?? => use on null or undefined

let val1
// val1=10 ??15 //store the first value it get
// val1= null ?? 45
// val1=12 ??null
// val1=null ??undefined
// val1=undefined ?? null //if both null undefined it prefer 2nd value
val1= undefined ??34 ?? 677

console.log(val1);


// terniary operator ?

// condition ? true:false

const price=100

price>=80 ? console.log("more than 80"):console.log("less than 80")


