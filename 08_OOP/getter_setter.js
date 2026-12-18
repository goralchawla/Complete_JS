class User{
    constructor(email,password){
        this.email=email,
        this.password=password
    }

    //get kiya toh set bhi karna hi padega
    get password(){
        return `${this._password}goral`
    }
    set password(value){
        this._password=value
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email=value
    }
}
const goral=new User("goral@gmail.com","abc")
console.log(goral.password)
console.log(goral.email)