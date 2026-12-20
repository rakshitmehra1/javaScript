const date1=new Date()
// console.log(date1)
// DIFFERENT METHODS
// console.log(date1.toString())
// console.log(date1.toDateString())
// console.log(date1.toLocaleString())
// console.log(typeof date1) //object
// let myCreatedDate=new Date("2023-01-23") //yy-mm-dd  in this month is started from 0
let myCreatedDate=new Date(2023,0,23,5,3) 
// console.log(myCreatedDate);
// let myTimestamp=Date.now() //give millisecond as output


let myTimestamp=Math.floor(Date.now()/1000)  //this give seconds
// console.log(myTimestamp);
let myDate=new Date()
console.log(myDate.getMonth());
console.log(myDate.getDate());
console.log(myDate.getTime()); //return millisecond

myDate.toLocaleString('default',{
    month:"long"


})

// with tolocalestring we can customise it








