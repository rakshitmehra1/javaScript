let a=10
const b=20
var c=30
//global scope

if(true){
    let a=100
    const b=200
    var c=300
    console.log(`inner ${a}`);
    console.log(`inner ${b}`);
    console.log(`inner ${c}`);
    //block scope
    
}

console.log(`outer ${a}`);
console.log(`outer ${b}`);
console.log(`outer ${c}`);

//now main problem with var and this style c=30 is that they dont have block scope


