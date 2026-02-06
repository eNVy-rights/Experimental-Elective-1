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

//date 31 jan
//npx create -react-app <appname>
//2nd way
// npm create vite@latest
//git remote add origin(nickname) "https://github.com/eNVy-rights/Experimental-Elective-1.git"



////----------------------------------------------------------------------------------------------------------------------------totally ignore these next line just for view 
//PS C:\Users\naman\Desktop\PE> gitinit
// gitinit : The term 'gitinit' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the spelling of the name, or if a 
// path was included, verify that the path is correct and try again.
// At line:1 char:1
// + gitinit
// + ~~~~~~~
//     + CategoryInfo          : ObjectNotFound: (gitinit:String) [], CommandNotFoundException
//     + FullyQualifiedErrorId : CommandNotFoundException
 
// PS C:\Users\naman\Desktop\PE> git init 
// Initialized empty Git repository in C:/Users/naman/Desktop/PE/.git/
// PS C:\Users\naman\Desktop\PE> git add .
// warning: in the working copy of 'vite-project/.gitignore', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/README.md', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/eslint.config.js', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/index.html', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/package-lock.json', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/package.json', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/src/App.css', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/src/App.jsx', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/src/index.css', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/src/main.jsx', LF will be replaced by CRLF the next time Git touches it
// warning: in the working copy of 'vite-project/vite.config.js', LF will be replaced by CRLF the next time Git touches it
// PS C:\Users\naman\Desktop\PE> git status
// On branch master

// No commits yet

// Changes to be committed:
//   (use "git rm --cached <file>..." to unstage)
//         new file:   New folder/add two.js
//         new file:   vite-project/.gitignore
//         new file:   vite-project/README.md
//         new file:   vite-project/eslint.config.js
//         new file:   vite-project/index.html
//         new file:   vite-project/package-lock.json
//         new file:   vite-project/package.json
//         new file:   vite-project/public/vite.svg
//         new file:   vite-project/src/App.css
//         new file:   vite-project/src/App.jsx
//         new file:   vite-project/src/assets/react.svg
//         new file:   vite-project/src/index.css
//         new file:   vite-project/src/main.jsx
//         new file:   vite-project/vite.config.js

// PS C:\Users\naman\Desktop\PE> git commit -m "Initial Commit"
// [master (root-commit) 9cadb33] Initial Commit
//  14 files changed, 3419 insertions(+)
//  create mode 100644 New folder/add two.js
//  create mode 100644 vite-project/.gitignore
//  create mode 100644 vite-project/README.md
//  create mode 100644 vite-project/eslint.config.js
//  create mode 100644 vite-project/index.html
//  create mode 100644 vite-project/package-lock.json
//  create mode 100644 vite-project/package.json
//  create mode 100644 vite-project/public/vite.svg
//  create mode 100644 vite-project/src/App.css
//  create mode 100644 vite-project/src/App.jsx
//  create mode 100644 vite-project/src/assets/react.svg
//  create mode 100644 vite-project/src/index.css
//  create mode 100644 vite-project/src/main.jsx
//  create mode 100644 vite-project/vite.config.js
// PS C:\Users\naman\Desktop\PE> git branch -M main
// PS C:\Users\naman\Desktop\PE> git remote add origin "https://github.com/eNVy-rights/Experimental-Elective-1.git"
// PS C:\Users\naman\Desktop\PE> git push -u origin main
// info: please complete authentication in your browser...
// Enumerating objects: 21, done.
// Counting objects: 100% (21/21), done.
// Delta compression using up to 8 threads
// Compressing objects: 100% (18/18), done.
// Writing objects: 100% (21/21), 31.26 KiB | 571.00 KiB/s, done.
// Total 21 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
// To https://github.com/eNVy-rights/Experimental-Elective-1.git
//  * [new branch]      main -> main
// branch 'main' set up to track 'origin/main'.
// PS C:\Users\naman\Desktop\PE> 
// ------------------------------------------------------------------
//npm run dev--for vite
//npm start for create-react-app

//date 5 feb
// in react there are two types of components functional and class components


//int add(int a, int b ){
// return a+b
// }
// add(10,20);



//date 6 feb 
//