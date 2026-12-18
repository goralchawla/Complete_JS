class User{
    constructor(username){
        this.username=username
    }

    logMe(){
        console.log(`Username is ${this.username}`)
    }
}


class Teacher extends User{
    constructor(username,email,password){
        super(username)
        this.email=email
        this.password=password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`)
    }
}

const userOne= new Teacher("Goral","goral@gmail.com","123")
userOne.addCourse()


const userTwo=new User("GoralChawla")
// userTwo.addCourse()    -->iske pass access nhi hai
userTwo.logMe() 


console.log(userOne instanceof Teacher)
console.log(userOne instanceof User)