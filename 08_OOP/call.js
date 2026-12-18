function setUserName(username){
    //complex DB calls
    this.username = username
    console.log("called")
}

function createUser(username,email,password){
    setUserName.call(this,username)      //call mein pehla attribute this hoga jo ye specify karega ki function callstack se hat toh rha hai but apna samaan deke hatega 
    //call humara current execution context kisi aur function ko de deta hai
    this.email=email
    this.password=password
}

const goral = new createUser("goral","goral@gmail.com","123")
console.log(goral)