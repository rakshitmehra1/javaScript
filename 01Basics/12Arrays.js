const arr1=[1,2,3,4] //in js array is like list of python ie there can be diff. data type in it
const myarr=new Array(1,2,3,4)
console.log(myarr);
// array method
myarr.push(6)  //append like function
myarr.pop() //remove the last element of array
myarr.unshift(9) //add value at start of array
myarr.shift() //remove value from start of array
// console.log(myarr);
console.log(myarr.includes(4));
console.log(myarr.includes(9)); //check whether element include in array
console.log(myarr.indexOf(2));
console.log(myarr.indexOf(8)); //this give -1 as output

const arr2=arr1.join() //convert array into string
console.log(arr2);
console.log(typeof arr2);
const arrnew=[1,2,3,4,5,6,7]

// slice an splice

// slice in this arrnew.slice(1,3) in this range index 3 is not included ie output is [2,3] and original array is not changed
//splice in this arrnew.splice(1,3) in this index 3 is not included ie output is [2,3,4] and original array is modified as output array is removed from original

console.log("A ",arrnew);
console.log(arrnew.slice(1,3));
console.log("B ",arrnew);
console.log(arrnew.splice(1,3));
console.log("C ",arrnew);













