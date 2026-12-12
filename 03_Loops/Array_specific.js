//for of
// const arr=[1,2,3,4,5]
// for(const num of arr){
//     console.log(num)
// }

// const greetings="Hello World"
// for(const greet of greetings){
//     console.log(greet)
// }




//Maps
// const map=new Map()
// map.set('IN',"India")
// map.set('USA',"United States of America")
// map.set('FR',"France")
// map.set('IN',"India")

// console.log(map);
// for(const [key,value] of map){
//     console.log(key , ':-' , value)
// }






// const myObj={
//     'game1':'NFS',
//     'game2':"spiderman"
// }
// for(const [key,value] of myObj){
//     console.log(key , ':-' , value)
// }

// for(const key in myObj){
//     console.log(myObj[key])
// }





// const prog=["js","py","rb","java","cpp"]
// for(const key in prog){
//     console.log(prog[key])
// }




//map is not iteratable
// const map=new Map()
// map.set('IN',"India")
// map.set('USA',"United States of America")
// map.set('FR',"France")
// for(const key in map){      //cannot be used
//     console.log(key)
// }










//ForEach loop
// const prog=["js","py","rb","java","cpp"]
// prog.forEach(function (item){
//     console.log(item)
// })    //item brings each element from array  //no name of function is to be given   // can use the function on item
// prog.forEach((item)=>{
//     console.log(item)
// })


// function printMe(item){
//     console.log(item)
// }
// prog.forEach(printMe)   //only refernce of function




// prog.forEach((item,index,arr)=>{
//     console.log(item,index,arr)
// })





// const myCoding=[
//     {
//         languageName:"javascript",
//         languageFileName:"js"
//     },
//     {
//         languageName:"java",
//         languageFileName:"java"
//     },
//     {
//         languageName:"python",
//         languageFileName:"py"
//     }
// ]
// myCoding.forEach((item)=>{
//     console.log(item.languageName)
//     console.log(item.languageFileName)
// })




//foreach does't return any thing
// const prog=["js","py","rb","java","cpp"]
// const values=prog.forEach((item)=>{
//     console.log(item);
//     return item
// })
// console.log(values)





//filter do return values
// const myNums=[1,2,3,4,5,6,7,8,9]
// const newNums=myNums.filter((num)=> {
//     return num>4
// })


// const newNums=[]
// myNums.forEach((num)=>{
//     if(num>4){
//         newNums.push(num)
//     }
// })

// console.log(newNums)






// const myNums=[1,2,3,4,5,6,7,8,9]
// const newNums=myNums.map((item)=> item+10)

// const newNums=myNums.map((num) => num*10).map((num)=> num+1).filter((num)=> num>=40)
// console.log(newNums)









//reduce
// const myNums=[1,2,3]
// const myTotal=myNums.reduce((acc,currval)=>{
//     console.log(`acc: ${acc} and currval ${currval}`)
//     return acc+currval
// },0)
// console.log(myTotal)





 


// const course=[
//     {
//         itemName:"js course",
//         price:2999
//     },
//     {
//         itemName:"py course",
//         price:3999
//     },
//     {
//         itemName:"java course",
//         price:4999
//     },
// ]
// const price=course.reduce((acc,item)=>acc+item.price,0)
// console.log(price)