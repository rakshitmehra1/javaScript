const accountId=1234
let acccountEmail="rakshit@google,com"
var password="1234567"
accountCity="Amritsar"
let accountState  //here i have not define value of variable so thats why it will show undefined
/*
here remember not use var as it as issue of block scope and functional scope 
so thats why we use let 
and also not to use the method that is use in accountCity
*/
// accountId=2
console.log(accountId);
// another meethod to print in javascript as table
// remember to put input in square bracket in console.table([])
console.table([accountId, acccountEmail, password, accountCity, accountState])
console.log(typeof accountId)



