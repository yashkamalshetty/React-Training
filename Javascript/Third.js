// export function add(x,y){
//     return x+y;
// }
// export function sub(x,y){
//     return x-y;
// }
// export function product(x,y){
//     return x*y;
// }
// export function div(x,y){
//     return x/y;
// }

// function add(x,y){
//     return x+y;
// }

// export default add


//Synchronous and asynchronous Programming
// console.log("Program Started....");

// setTimeout(() => {
//     console.log("Fetching data from API....");
// },5000);

// console.log("Closing our Application....");

// const datas = [
//     {name:"Akarsh",Profession:"Software Developer"},
//     {name:"Pranava",Profession:"Software Tester"}
// ]

//1. Callback function to solve the problem caused by asynchronous programming

// function getDatas(){
//     setTimeout(() => {
//         let output = "";
//         datas.forEach((data,index) => {
//             output += `<li>${data.name} - ${data.Profession}</li>`
//         })
//             document.body.innerHTML = output;
//     }, 3000);
// }

// function createData(newData, callback){
//     setTimeout(() => {
//         datas.push(newData);
//         callback();
//     },5000);
// }

// createData({name:"Yash",Profession:"Software Tester"}, getDatas);

//2. Promise to solve the problem caused by asynchronous programming

// function createData(newData){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//         datas.push(newData);
//         let error = false;
//         if(!error){
//             resolve();
//         }
//         else{
//             reject("Some Error Occured...")
//         }
//     },5000);
// })
// }

// createData({name:"Yash",Profession:"Software Tester"})
// .then(getDatas)
// .catch(err=>console.log(err));

//3. Async/Await

// function createData(newData){
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//         datas.push(newData);
//         let error = false;
//         if(!error){
//             resolve();
//         }
//         else{
//             reject("Some Error Occured...")
//         }
//     },5000);
// })
// }

// async function start(){
//     await createData({name:"Yash",Profession:"Software Tester"});
//     getDatas();
// }

// start();

//ES6


//Template literals -

// let name = "Abhishek";
// let city = "Mysore";
// let profession = "Trainer";

// console.log(`Welcome to JS Session. My name is : ${name}. I am from ${city}. My Profession is ${profession}`);

//Array Destructuring -

// let num = [10,20,30,40];

// let[x, y, z, a] = num;

// console.log(x);
// console.log(y);
// console.log(z);
// console.log(a);

// Spread Operators -

// let num = [10,20,30,40];

// let second_num = [...num,50,60];

// console.log(num);
// console.log(second_num);

// Rest Opearators -

// function displayName(...name){
//     console.log(name);
// }

// displayName("Akarsh","Pranava","Yash");

// function sum(...numbers){
//     return numbers.reduce((a,b)=>a+b);
// }
// console.log(sum(1,2,3,4,5,6,7,8,9));

// Class -

// class Employee{
//     constructor(name){
//         this.name = name;
//     }
//     greet(){
//         console.log(`Welcome : ${this.name}`);
//     }
// }

// let emp1 = new Employee("Ravi");
// let emp2 = new Employee("Ajay");
// let emp3 = new Employee("Sachin");
// emp1.greet();
// emp2.greet();
// emp3.greet();

// Map -

// let emp = new Map();

// emp.set("id","111");
// emp.set("name","Akarsh");
// emp.set("city","Mangalore");

// console.log(emp.get("id"), emp.get("name"), emp.get("city"));

// Set -

// let set = new Set();

// set.add(10);
// set.add(20);
// set.add(30);
// set.add(40);
// set.add(20);

// console.log(set);




