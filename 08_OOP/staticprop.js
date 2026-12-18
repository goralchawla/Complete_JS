class User{
    constructor(username){
        this.username=username
    }

    logMe(){
        console.log(`Username is ${this.username}`)
    }

    static createId(){
        return `123`
    }
}

const userOne=new User("Goral");
// console.log(userOne.createId())   //static will stop from making id(stop from using method)


class Teacher extends User{
    constructor(username,email){
        super(username)
        this.email=email
    }
}

const UserTwo= new Teacher("iphone","i@phone.com")
UserTwo.logMe()
// console.log(UserTwo.createId())