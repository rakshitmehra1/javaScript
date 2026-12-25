let myArr=[1,2,3,4,5]
// const myTotal=myArr.reduce(function (accumulator,currentValue) {
//     console.log(`acc:${accumulator} currVal:${currentValue}`);
//     return accumulator+currentValue
// },0) //after func we provide initial value of acc after,

// console.log(myTotal);
// now same with arrow function
const myTotal=myArr.reduce((acc,currval)=>acc+currval,0)
console.log(myTotal);

