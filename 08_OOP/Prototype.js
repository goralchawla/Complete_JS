// let myName = "Goral      "

// console.log(myName.length)     ->11
// console.log(myName.truelength())   //--> ek property(method) bana hai hume



let myHeros = ["thor","spiderman"]
let heroPower = {
    thor : "hammer",
    spiderman : "sling",

    getSpiderPower: function(){
        console.log(`Spidy Power is ${this.spiderman}`)
    }
}

//top leve ki hierarchy --> sabh object ke through hi toh jaate hai
Object.prototype.goral = function(){
    console.log(`goral is present in all objects`)
}

Array.prototype.heyGoral = function(){
    console.log("Goral says Hello")
}
// heroPower.goral()
// myHeros.goral()


// heroPower.heyGoral()
// myHeros.heyGoral()










// Inheritance
const User={
    name:"goral",
    email:"goral@gmail.com"
}
const Teacher={
    makeVideo : true
}
const TeachingSupport={
    isAvailable : false
}
const TASupport = {
    makeAssignment : "JS Assignment",
    fullTime : true,
    __proto__: TeachingSupport
}
Teacher.__proto__ = User



//modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)




let anotherUserName = "Goral Chawla      "
String.prototype.trueLength = function(){
    console.log(`${this}`)
    console.log(`True Length is: ${this.trim().length}`)
}
anotherUserName.trueLength()