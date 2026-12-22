//singleton
// object.create()

// Object Literal

const myObj={
    name: "Rakshit", //remember in this name is defaulty ie key is considered as string we dont need tp specify it
    age:19,
    college:"NIT J",
    "email":"rakshitmehra@nit",

}

console.log(myObj.name);
console.log(myObj["name"])//this method is another method an dwe requirethis as now email cant be cllled by 1st method irt can oly be use by ths method

// console.log(myObj.email);// error
console.log(myObj["email"]);

// SYMBOL
const mysym=Symbol("key1")
const myobj2={
    name: "Rakshit", //remember in this name is defaulty ie key is considered as string we dont need tp specify it
    age:19,
    // mysym:"key1value" //in this it will not use as symbol it will be only normal key
    [mysym]:"keyvalue1" //now it use as symbol

    
}

console.log(myobj2[mysym]); //in this no string use when it is use as symbol

// object freeze it is when we want that no more change should be done in object
myObj.email="hello@gmail"
Object.freeze(myObj) //syntax of freeze
myObj.email="hello@google"

console.log(myObj);
console.log(myobj2); //see it is showing symbol in mysym

// Function in object
const jsuser={
    name:"rakshit",
    age:19,
}
jsuser.greeting=function(){
    console.log("hello js user");

    
}
jsuser.greeting2=function(){
    console.log(`hello ${this.name}`); //this. is use to access keys in object
    
}
console.log(jsuser.greeting()); //now it is function so () require
console.log(jsuser.greeting2());


//DE STRUCTURE => it help basically while accessing some value in object by short form
const course={
    name:"js course",
    language:"hindi",
    courseInstructor:"Hitesh",
}
console.log(course.courseInstructor);
// destructure
// const {courseInstructor}=course
// console.log(courseInstructor); //now i can directly access by courseinstuctor

const {courseInstructor:inst}=course //now  :this help it to make short form now i can access through inst

console.log(inst);


