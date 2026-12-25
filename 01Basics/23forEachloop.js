// foreach loop is a method in array
let myArr=[1,2,3,4,5]
myArr.forEach(function (item){
    // console.log(item);
    
}) //we use callback function in this which is without name

// another method to use function
function print(item){
    console.log(item);
    
}
// myArr.forEach(print) //just give refernce of function not execute it


myArr.forEach( (item)=>{
    // console.log(item);
    
}) //use arrow function

// for each loop also give another thing as argument 1)values,2)index,3)array

myArr.forEach( (item,index,array)=>{
    console.log(item,index,array);
    
})

// array with object

let arr=[
    
    {
        username:"rakshit",
        city:"amritsar"
        
    },
    {
        username:"dkjw",
        city:"banglore"
        
    },
    {
        username:"gopal",
        city:"jalandhar"
        
    },
    {
        username:"tania",
        city:"mumbai"
        
    },
    
]
arr.forEach((item)=>{
    console.log(item.username);
    
})

// remember foreach loop dont return any thing if we assign this value in variable
const forEach=myArr.forEach((item)=>{
    return item
})
console.log(forEach); //it will be undefined
