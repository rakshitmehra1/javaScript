const name="rakshit"
const lname=" mehra"
// console.log(name+lname)
//another method to print like this f string in python buth here we us``
// console.log(`my name is ${name} ${lname} thanku`)

const gameName=new String('hello') //this is object to see thi use console

// console.log(gameName[0])
console.log(gameName.length)
console.log(gameName.toUpperCase())
console.log(gameName.charAt(0));
console.log(gameName.indexOf('h'))
// substring and slice similar like in python

console.log(gameName.substring(0,3))
console.log(gameName.slice(0,4)) //can use negative index in slice but not in substring
// trim method which is like strip in python
const str="    hello    "
const newStr=str.trim() //there is also trimstart() and trimend()
console.log(str);

console.log(newStr)

// REPLACE METHOD
str1="hello how are you"
console.log(str1.replace("are","hi"));
// Includes method similar like in in python

console.log(str1.includes("hello"))

// split( ) method
console.log(str1.split(" "));


 