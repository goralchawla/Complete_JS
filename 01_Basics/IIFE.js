//Immediately Invoked Function Expression (IIFE)

(function chai(){
    console.log("DB CONNECTED")
})();

//global scope ke pollution ko hatane ke liye

( (name)=>{
    console.log(`DB CONECTED TWO ${name}`)
} )("goral");

//semi colon is must at end