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

// console.log(`outer ${a}`);
// console.log(`outer ${b}`);
// console.log(`outer ${c}`);

//now main problem with var and this style c=30 is that they dont have block scope

function one(){
    const username="rakshit"
    function two(){
        const website="youtube"
        console.log(username);

        
    }
    two()
    // console.log(website); //it will show error as block scope of two is limited to it only
    

}
one()
// console.log(username); //also same error as website scope problem
// two() //also two is not defined outside as it is avaliablein one()

// *****************INTERESTING CASE*********************
console.log(addOne(5));

function addOne(num){
    return num+1
}

console.log(addOne(5));
// console.log(addTwo(5));


const addTwo=function(num){
    return num+2
}
console.log(addTwo(5));

// differnce in both case is that in 1 case we can access the function before intialisation but in 2nd case it will show error

