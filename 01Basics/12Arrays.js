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

const marvel_heros=["thor","ironman","hulk"]
const dc_heros=["superman","batman","flash"]
const arr4=[1,2,3,4]
// marvel_heros.push(dc_heros,arr4) //can add 1 or more element in array

const all=marvel_heros.concat(dc_heros,arr4) //work as extend in python
// major diff in push and concat is that push modifies existing array but concat create new array 
console.log(all);  //add array as elememt 

// SPREAD
const arr_spread=[...marvel_heros,...dc_heros,...arr4] 
// in ... is spread and it frees all elements
console.log(arr_spread);

// FLAT
const arr_flat=[1,2,3,[4,5,6],7,8,[1,2,4,[6,7,8]]]
console.log(arr_flat.flat(Infinity)); //in flat we give depth ie how much depth it go we can also assign infinity

console.log(Array.isArray("rakshit"))
console.log(Array.from("rakshit")); //convert str into array
console.log(Array.of("rakshit")); //also convert str into array

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3));

console.log(Array.from({name:"rakshit",age:19})); //cant read object sp return empty array


















