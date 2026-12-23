// this give the context of ie like for this function the context is this object

const obj={
    username:"rakshit",
    price:999,
    welcomeMessage:function(){
        console.log(`${this.username} ,welcome to website`);
        console.log(this);
        
    }
}
// obj.welcomeMessage()
obj.username="tania"
// obj.welcomeMessage()

// console.log(this); //this will give blank object as we are in node environment and not in browser if we were in browser then context will be windows
// global object for browser in js is window

// function one(){
//     let username="rakshit"
//     console.log(this) //this give long output
// }
// one()
const one=function(){
    let username="rakshit"
    console.log(this) //this give long output    
}
// one()
// arrow function
// const two=(n1,n2) =>{
//     return n1+n2
// }
// in arrow function => this arrow is use if we use{} then it explict return that is return keyword is require

// const two=(n1,n2) => n1+n2

const two=(n1,n2) => (n1+n2) //here this parenthesis method is prefer as it is use to return object also
console.log(two (1,2))

const three=() => ({username:"rakshit",
    age:19,
    branch:"mech"
})
console.log(three());
