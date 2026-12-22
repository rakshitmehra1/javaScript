const { useLayoutEffect } = require("react");

const user={}
// how we can add new element in object
user.id=1213
user.email="some@gmail.com"
user.IsLoggedIn=false
console.log(user);

const user2={
    email:"rakshit@some.com",
    fullname:{
        username:{
            fname:"rakshit",
            lname:"mehra",
        }

    }

}

console.log(user2.fullname.username.fname);

obj1={1:'a',2:'b'}
obj2={3:'c',4:'b'}
obj3={4:'e',5:'f'}
const combo={obj1,obj2} //this give nested object as output
console.log(combo);

const combine_obj=Object.assign({},obj1,obj2,obj3) //{} this represent the target and rest objjis source the major diff to set target {} is that now it is store in {} if we skip this then obj1 will be target

console.log(combine_obj);

// the most use method is by spread
const combine={...obj1,...obj2}
console.log(combine);

const users=[
    {
        id:1,
        email:"r@gmail.com"


    },
    {
        id:2,
        email:"r1@gmail.com"

    },
    {
        id:3,
        email:"r3@gmail.com"
    }
]
// now if i want to access from array nested object
console.log(users[1].email);

console.log(Object.keys(user)); //return array of keys
console.log(Object.values(user));
console.log(Object.entries(user)); //return a array in which nested array are there conating key value pair

