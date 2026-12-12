// let a=11;
// let b=22;
// let c=33;
// console.table([a,b,c]);  --> ot display multiple values in table format


// var --> global scope
//let --> functional scope
//const --> functional scope


// "use strict"; --> //treat all JS code as newer version


// console.log(typeof undefined);  -->undefined
// console.log(typeof null);   -->Object


// let score="33"
// console.log(typeof score);
// let valueInNumber=Number(score);
// console.log(typeof valueInNumber);   --> null is ocnverted to 0,any string or undefined is coverted to NaN



//Conversion of anything to boolean
//1 --> true
//"Goral"-->true
//""-->false



// console.log(+true); -->1




// console.log("2">1);     -->true in both parts
// console.log("02">1);



// let arr=[1,2,3,4,5];
// console.log(typeof arr);     -->object



// stack(primitive type)      heap(non-primitive)




// console.log(`Hello my name is ${2+2} and my repo count ${"hello"}`);    -->interpolation




// const name=new String('Goral-chawla');
// console.log(name.__proto__);
// console.log(name.length);
// console.log(name.toUpperCase());
// console.log(name.charAt(2));
// console.log(name.indexOf('o'));

// const newname=name.substring(0,4);
// console.log(newname);

// const another=name.slice(0,-1);
// console.log(another);

// const newstring="    goral   ";
// console.log(newstring.trim());

// console.log(name.split('-'));     -->gives an array


// const url="https://hitesh.com/hitesh%20choudhary"
// console.log(url.replace('%20','-'));
// console.log(url.includes('hitesh'));




//new keyword is used tospecify a datatype for a variable and in output specially casts datatype




// const balance=new Number(100);
// console.log(balance);

// console.log(balance.toString.length);
// console.log(balance.toFixed(2));


// const otherNumber=23.8966
// const otherNumber1=123.8966
// console.log(otherNumber.toPrecision(3));
// console.log(otherNumber1.toPrecision(3));


// const hundreds=1000000000;
// console.log(hundreds.toLocaleString('en-IN'));






//********************Maths************************
// console.log(Math.abs(-4));
// console.log(Math.round(4.6));
// console.log(Math.ceil(4.6));
// console.log(Math.floor(4.6));

// console.log(Math.random());
// console.log(Math.random()*10 + 1);
// console.log(Math.floor(Math.random()*10 + 1));



//to get random value in a range
// const min=10;
// const max=20;
// console.log(Math.floor(Math.random()*(max-min+1))+min);





//******************Date*********************
//type of date is object
// let myDate=new Date();
// console.log(myDate);
// console.log(myDate.toString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleString());

//month 0 se start hote hai
// let myCreatedDate=new Date(2023,0,23)
// let myCreatedDate1=new Date(2023,0,23,5,3)
// let myCreatedDate2=new Date("01-14-2023")
// console.log(myCreatedDate2.toLocaleString());


// let myTimeStamp=Date.now();
// console.log(myTimeStamp);
// console.log(myCreatedDate.getTime());
// console.log(Math.floor(Date.now()/1000));



// let newDate=new Date();
// console.log(newDate);
// console.log(newDate.getMonth()+1);
// console.log(newDate.getDay());

// console.log(newDate.toLocaleString('default',{
//     weekday:"long"
// }));



