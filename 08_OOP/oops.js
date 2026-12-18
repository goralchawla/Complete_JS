// const user={
//     username:"goral",
//     loginCount: 8,
//     signedIn:true,

//     getUserDetails:function(){
        // console.log("Got User Details from DB")
        // console.log(`Username: ${this.username}`)
//         console.log(this)
        //this refers to current context
//     }

// }

// console.log(user.username);
// console.log(user.getUserDetails())
// console.log(this)






//constructor
function User(username, loginCount, isLoggedIn){
    this.username=username;
    this.loginCount=loginCount;
    this.isLoggedIn=isLoggedIn;

    return this;   // --> doesn't required though
}
// const userOne=User("goral",12,true)
// const userTwo=User("Hello",17,false)
// console.log(userOne)



//new is the constructor function
const userOne=new User("goral",12,true)
const userTwo=new User("Hello",17,false)
// console.log(userOne)
console.log(userOne.constructor)
// console.log(userTwo)


// new
// new object is create
// constructor function is called
// this ke andar add ho jaayega