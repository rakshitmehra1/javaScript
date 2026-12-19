// There are 2 types of datatypes :
//#PRIMITIVE: 
// 7 types: string, number, boolean, null, undefined, symbol,bigint


// Reference(Non Primitive):
// arrays ,function, objects


// js is dynamic programming
//=> here why we not specify not the datatype before defining variable

const hello=123
const uijoor=true
const lkjrj="hello"

// in js there is no float 100.3 is only number
let symbolEg=Symbol("123")
let symbolEg2=Symbol("123")
console.log(symbolEg===symbolEg2)  //symbol is use for unique value so 2 same valuw=e in symbol will not be equa;

let bigNumber=123456789n  //here n is use to convert number into bigint
const objectEg={
    hello:1234,
    age:"23456",  //rememeber ,

}

const myfunct=function(){
    console.log("hello");
}
