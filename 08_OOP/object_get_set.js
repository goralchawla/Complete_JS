const User={
    _email:"g@gc.com",
    _password:"abc",


    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email=value
    }
}

const goral=Object.create(User)
console.log(goral.email)