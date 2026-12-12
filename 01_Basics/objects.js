//object literals


// const mysym = Symbol("key1");
// const JsUser={
//     name:"goral",
//     "fullname":"goral Chawla",
//     [mysym]:"mykey1",
//     age:18,
//     location:"delhi",
//     email:"goralchawla@google.com",
//     isLoggedIn:false,
//     lastLoginDays: ["Monday","Saturday"]
// }

// console.log(JsUser.email);
// console.log(JsUser["email"]);
// console.log(JsUser["fullname"]);
// console.log(JsUser[mysym]);


// JsUser.email="goral@chatgpt.com";
// Object.freeze(JsUser);
// JsUser.email="goral@microsoft.com";
// console.log(JsUser.email);      --> gives chatgpt one only



// JsUser.greetings=function(){
//     console.log("Hello JS User");
// }
// JsUser.greetings2=function(){
//     console.log(`Hello JS User,${this.name}`);
// }
// console.log(JsUser.greetings2());







//singleton
// const tinderUser=new Object();




// const tinderUser={}
// tinderUser.id= "123abc";
// tinderUser.name="Sammy"
// tinderUser.isLoggedIn= false;
// console.log(tinderUser);


// const regularUser={
//     email:"some@gmail.com",
//     fullname:{
//         userfullname:{
//             firstname:"goral",
//             lastname:"chawla"
//         }
//     }
// }
// console.log(regularUser.fullname.userfullname.firstname);




// const obj1={1:"a",2:"b"}
// const obj2={3:"c",4:"d"}
// const obj3=Object.assign({},obj1,obj2)        -->{} use karna chahiye for target
// const obj3={...obj1,...obj2}         -->spreading
// console.log(obj3);





// const users=[
//     {
//         id:1,
//         email:"g@gmail.com"
//     },
//     {
//         id:1,
//         email:"g@gmail.com"
//     },
//     {
//         id:1,
//         email:"g@gmail.com"
//     }
// ]
// console.log(users[0].id);
// console.log(tinderUser);

// console.log(Object.keys(tinderUser));      -->array
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));      --> array of arrays of key value

// console.log(tinderUser.hasOwnProperty("isLoggedIn"));





// const course={
//     coursename:"js in hindi",
//     price: "999",
//     courseInstructor: "hitesh"
// }

// course.courseInstructor

// const{courseInstructor:instructor}=course
// console.log(courseInstructor);
// console.log(instructor);





// const navbar=({company}) =>{       -->destructuring

// }
// navbar(company="hitesh")






