// IIFE=> immediately invoked function expression
// ()() this is basic syntax of iife in first() we define function and second execute it

(function one(){
    console.log(`DB connected`)
})();
// remember when we need to finish one iife and second start always put ;
((name) => (console.log(`${name} hello`)))('rakshit')

// we can also pass arument in iife and also we can use arrow function