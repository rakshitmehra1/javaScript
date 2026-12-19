"use strict";//this is use and now all code will treat as newer version of js
//alert( 3+3 ) //this mostly work in browser and not in node js


console.log(3
    +
    3)//in this node js will avoid spaces but code readiblity is not good


/*
DATATYPES:
1  number=> range till 2 to power 53

2 bigint
3 string=> ""
4 boolean=> true/false
5 null=> standaolne value use when we are not assigning any value to varaible
6 undefined => when variable is only defined
7 symbol=> unique 
8 object=>

===>maor diff bw undefined and null is that when both datatype are check null show object where as undefined show undefined
so null is a object



*/
let age=19
let name="rakshit"
let state;
let city=null
let loggedIn=true

console.log(typeof loggedIn) //use as to give output of type of data type

console.log(typeof city)//give output as object
console.log(typeof state) //give undefined as output


// here typeof is use to give type of datatype

console.table([typeof city,typeof loggedIn,typeof name,typeof age])
