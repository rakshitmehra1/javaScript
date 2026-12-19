let test="33"
console.log(test)
console.log(typeof test)
let valueInNumber=Number(test) //here Number is use as type converter here String can also use
// remember to use capital N
console.log(valueInNumber)
console.log(typeof valueInNumber)


// CASE 2
let test2="33asd"
console.log(test2)
console.log(typeof test2)
let valueInNumber2=Number(test2) //here Number is use as type converter here String can also use
// remember to use capital N
console.log(valueInNumber2)
console.log(typeof valueInNumber2)

// here it will generate type as number but value will be NaN

/*
Number type conversion
1) "33" => 33 
2)"33adl" => value=NaN(not a number) but type will be number
3)true => 1  and false=> 0
4)null will 0 as value
5)undefined => value NaN

*/
let loggedIn=-3
let booleanLoggedIn=Boolean(loggedIn) //remember B
console.log(booleanLoggedIn)
console.log(typeof booleanLoggedIn)
// 1/or number=>true   0=>false
// "" =>false  "value"=> true

let someNumber=33
let value=String(someNumber)
console.log(value)
console.log(typeof value)
