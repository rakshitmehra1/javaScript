const myArr=[1,2,3,4,5,6,7,8,9,10]
const newArr=myArr.filter( (nums)=> nums>4) //here i am using implicit return
console.log(newArr);

// here explicit return
const newArr2=myArr.filter((num)=>{
    return num>4
})
console.log(newArr2);

// filter using foreach
const newArr3=[]
myArr.forEach((num)=>{
    if(num>4){
        newArr3.push(num)
    }
})

console.log(newArr3);

// map function
const newArr4=myArr.map( (num)=> num+10)
console.log(newArr4);

// same task with foreach
const arr=[]
myArr.forEach((item) => {
    arr.push(item+10)
})
console.log(arr);

// chaining
// const mynew=myArr.map((num)=> num*10).map((num)=> num+1).filter((num) => num>=40)

// above chain can also be wriiten like this
const mynew=myArr.map((num)=> num*10)
.map((num)=> num+1)
.filter((num) => num>=40)

console.log(mynew);
