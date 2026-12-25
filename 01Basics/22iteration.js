for (let i = 0; i <=10; i++) {
    const element =i+1
    // console.log(element);
    
    
}

// in for  loop control flow and another loop can also be there
for (i=0;i<=10;i++) {
    if(i==2){
        // console.log("hello");
        
    } else{
        // console.log(i);
        
    }

    

}
for (i=1;i<=10;i++){
    for (j=1;j<=i;j++){
        // console.log(j);
        
    }
}

// break and continue
for (i=0;i<=20;i++){
    if (i==5){
        // console.log('detected 5');
        break //terminate the iteration
        
    }
    // console.log(`index is ${i}`);
    
}
for (i=0;i<=20;i++){
    if (i==5){
        // console.log('detected 5');
        continue //skip only this iteration
        
    }
    // console.log(`index is ${i}`);
    
}

// WHILE  AND DO WHILE LOOP

let index=0
while(index<=10){
    // console.log(`index is ${index}`);
    index=index+2
    
}

let myArray=["h","e","l","l","o"]
let l=0
while(l<myArray.length){
    // console.log(`element is ${myArray[l]}`);
    l++
}

let m=0
do {
    // console.log(m);
    m++

} while(m<=10)

    // special case for do while loop
let n=11
do {
    console.log(n);
    
} while(n<=10)

// for of loop
const arr=[1,2,3,4,5]
for (const i of arr) {
    // console.log(i);
    
}

const str='hello'
for (const char of str) {
    console.log(`each char of str is: ${char} `);
    
}

// Maps => these are special object that are iterable and contain unique value

const map=new Map()
map.set('IN','India')
map.set('FR','France')
map.set('USA','United States of America')
map.set('UK',"United Kingdom")

// console.log(map);

for (const key of map) {
    console.log(key); //return array of key value pair
    
}

// to get key and value seperataly use this
for (const [key,value] of map) {
    console.log(`key is ${key}`);
    console.log(`value is ${value}`);
    
    
    
}

const obj={
    1:"hello",
    2:"rakshit"
}

// for (const key of obj) {
    // console.log(key);
    
    
// } //produce error as object is not iterable

//for in loop
const myobj={
    js:"javascript",
    cpp:"c++",
    py:"python",
}

for (const key in myobj) {
    console.log(`key is ${key} and value is ${myobj[key]}`);
      
} //to make object iterable we use for in loop

// on array for in loop only give index whereas for of loop allow you to print element
for (const key in arr) {
    console.log(key);

}

// now for in loop dont work on maps
// for (const key in map) {
//     console.log(key);
    
    
    
// }
