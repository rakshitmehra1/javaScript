const balance=2000
if(balance<500){
    console.log(`balance is less than 500`);
    

}
else if(balance<1000){
    console.log('balance is less than 1000');
    
}
else if(balance<1500){
    console.log('balance is less than 1500');
    
    
}
else{
    console.log("no case");
    
}

let userloggedInemail=true
let userloggedIngoogle=false

if(userloggedInemail ||userloggedIngoogle){
    console.log('user logged in');//|| represent boolean or
    
}
const userloggedIn=true
const debitCard=false
if(userloggedIn&&debitCard){
    console.log('both are true');
    
}else{
    console.log('one or both are false');
    
}