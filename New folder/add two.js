// let a=10,b=6;
// console.log(a+b);
//why let?let is  not type bound
//why console? to debug 
//why +? to add two numbers
// {let a=10,b=10;}
// console.log(a+b);
//why error? block scopein let is not accessible outside the block
// {var a=10,b=10;}
// console.log(a+b);
//why no error? var is function scope so accessible outside the block
// {const a=10,b=10;}
// console.log(a+b);
//why error? const is block scope so not accessible outside the block
// const a=10;
// console.log(a);
// a=20;
// console.log(a);
// //why error? const value cant be changed
// var a=10;
// console.log(a);
// a=20;
// console.log(a);
// //why no error? var value can be changed
// let a=10;
// console.log(a);
// a=20;
// console.log(a);
//why no error? let value can be changed
// console.log(a);
// const a=10;
//why error? temporal dead zone-tcz- in const and let we cant access before declaration
//in var we can access before declaration with undefined value
//hoisting-in var declaration is hoisted to the top of the scope
//let will also give error if we try to access before declaration
//const will also give error if we try to access before declaration
// for(let i=0;i<5;i++){
//     console.log(i);
// }
// let i=0 
// while(i<5){
//     console.log(i);
//     i++;
//}
// let i=0;
// do{
//     console.log(i);
//     i++;        
// } while(i<5);

// console.log(5=='5');//true
// console.log(5==='5');//false
// console.log(0==false);//true
// console.log(0===false);//false
// console.log(null==undefined);//true
// console.log(null===undefined);//false    
   
// let num=10;//number
// let str='hello';//string
// let arr=[1,2,3];//array object
// let obj={name:"robin",age:10};//object
// let a;//undefined
// let emp=null;//object null
// let isok=true;//boolean
// console.log(typeof num);
// console.log(typeof str);
// console.log(typeof arr);
// console.log(typeof obj);
// console.log(typeof a);
// console.log(typeof emp);
// console.log(typeof isok);
// //typeof is used to know the data type of a variable

// function add(a,b){
//     return a+b;
// }   
// console.log(add(10,20));
// console.log(add('hello ','world'));
// console.log(add(10,' apples'));
//parameters and arguments
//during function declaration we use parameters
//during function call we use arguments
//function can return only one value

// let add=((a,b)=>{
//     console.log(a+b);
// });
// add(10,20);

// function greet(name) {  
//     console.log("Hello! everyone"+name);
// }
// greet("robin");
// function greet(name) {  
//     console.log("Hello! everyone "+name);
// }
// function add(x, y) {
//     return x + y;
// }
// console.log(add()); //nan
// console.log(add(5)); //nan
// console.log(add(5, 10)); //15
// console.log(add(5, 10, 15)); //15

// let arr=[1,2,3,4,5];
// for(int i: arr){
//     console.log(i);
// }

//for each loop
// let arr=[1,2,3,4,5];
// arr.forEach(function(i){
//     console.log(i);
// });
//odd loops

//-------------------------------------------------------------------------------------------------------------------------------------date 30 jan 

//find even element in code
// let arr=[1,2,3,4,5,6,7,8,9,10];
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//         console.log(arr[i]);
    // }
// }


// const person={key:"hello"};
// console.log(person.key);
// person.key="bye";
// console.log(person.key);
// const arr=["apple","banana","cherry"];
// arr.push("date");
// console.log(arr);

// const sales="Toyota";
// function carType(name){
// return name=="Honda"?name:"sorry we dont sell this car";
// }

// const car={carn:"city",getCar:carType("Honda"),Special:sales};
// console.log(car.carn);
// console.log(car.getCar);
// console.log(car.Special);

// const colors=["red","green","blue"];
// colors.forEach(function(color){
//     console.log(color);
// // });
// colors.forEach((i)=>console.log(i));
// colors.forEach((i)=>console.log(i)); 

//wap to add 3 in arr using for each
const arr=[1,2,3,4,5];
// const arr1=["a","b","c","d","e"];
// arr.forEach((i,a)=>arr[a]=i+3
// );
// console.log(arr);

// for(const i in arr1){
//     console.log(i,arr1[i]);
// }
// for(const i in arr){
//     arr[i]=arr[i]+3;

// }
// console.log(arr);

// const user={
//     name:"robin",
//     age:20,
//     city:"bangalore"
// };
// for(const i in user){
//     console.log(i,user[i]);
// }


// for(const i of arr){
//     console.log(i);
// };
// for of loop

//for in is used to iterate over the properties of an object or the indices of an array
//for of is used to iterate over the values of an iterable object like an array or a string

// greet("robin");
// function greet(name){
//     console.log("hello "+name);
//     console.log(`hello ${name}`);//template literals
// }

// greet("robin");


// function as expression is used for dealing with hoisting

//anonymous function

const factorial=function(n)
{
    if(n===0||n===1)
    return 1;
    else
    return n*factorial(n-1);
};
console.log(factorial(5));
//npm node package manager
//npx :node

//date
//npx create -react-app <appname>
//2nd way
// npm create vite@latest
