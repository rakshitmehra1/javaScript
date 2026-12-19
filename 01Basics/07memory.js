// There are 2 type of memoryy stack and heap
// stack memory=> it is use for primitive datatype in this when we assign a value of another varaible to variable then a copy of that variable is assigned not original

// heap memory=> it is use for non primitive type in this when we assign original refernce is assigned

let Name="hello"
let anotherName=Name
anotherName="1213"
console.log(Name)
console.log(anotherName) //so Name value not change afterr changing name

let obj1={
    name:"rakshit",
    age:19,
}
obj2=obj1
obj2.age=12
console.log(obj1)
console.log(obj2) //now both change


