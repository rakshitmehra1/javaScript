const num1=100   //in this type js predict the type 
console.log(num1)

const num2=new Number(100.6578)  //in this it will become object 
console.log(num2) 

console.log(num2.toString().length)  //now this convert number into string and we can apply string method also

console.log(num2.toFixed(2)); //use to round off the floating value
console.log(num2.toPrecision(4));  //this make the precision value also include all value also number value
const num3=10000000
console.log(num3.toLocaleString()); //use to give output as default in million system ie put comma in it
console.log(num3.toLocaleString('en-IN')); //this give indian system




 
