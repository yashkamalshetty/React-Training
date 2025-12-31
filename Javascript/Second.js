// function display(){  
//     console.log("Good Afternoon: ");
//     console.log("How are you?");
//     console.log("Welcome to JS Tutorial");
// }

// display();

// function greet(name){  
//     console.log("Hello :",name);
// }

// greet("Akarsh");
// greet("Pranava")

// function add(a,b){
//     return a+b;
// }
// let res = add(3,2);
// console.log("Result: ",res);

// Anonymous function -
// let display = function (name) {
//     console.log("Welcome :",name)
// }

// display("Akarsh");

// let res = function(a,b){
//     return a*b;
// }

// console.log("result:", res(10,5));

//Arrow Functions-

// let display = (name) => {
//     console.log("Welcome : ",name);
// }

// let display = (name) => console.log("Welcome : ",name);
// display("Akarsh");

// let res = (x,y) =>  x+y;
// console.log("result:", res(10,5));

//setTimeout

// let display = setTimeout(() => {
//     console.log("Welcome");
// }, 5000);

// display;

//callback function -
// function Greet(name, callback){
//     console.log("Hello : ",name);
//     callback();
// }

// function sayBye(){
//     console.log("Bye");
// }
// Greet("Akarsh", sayBye);

//Default Parameter -
// function Greet(name = "Guest"){
//     console.log("Welcome : ", name);
// }

// Greet("Akarsh");
// Greet();

//Nested Function-

//Objects

// let employee = {
//     id: 111,
//     name: "Akarsh",
//     city: "Mangalore"
// }

// console.log(employee);
// console.log(employee.name);
// console.log(employee["name"]);

// employee.salary = 50000;
// console.log(employee);

// for(let key in employee){
//     console.log("Key : "+key+"Value : "+employee[key]);
// }

// let {id,name,city} = employee;

// console.log(id);
// console.log(name);
// console.log(city);

//DOM

// let p_obj = document.getElementById("p2");
// console.log(p_obj);
// p_obj.style.color = "red";

// let head_obj = document.getElementsByClassName("head1");
// console.log(head_obj);
// head_obj[0].style.color = "blue"; 

// let tag_obj = document.getElementsByTagName("p");
// console.log(tag_obj);
// tag_obj[2].style.color="red"

// let query_obj = document.querySelector(".head1");
// console.log(query_obj);
// let query_obj = document.querySelector("#p1");
// console.log(query_obj);
// let query_obj = document.querySelector("p");
// console.log(query_obj);

// let all = document.querySelectorAll("p");
// console.log(all);

//DOM Manipulation

// function handleClick(){
//     let obj = document.getElementById("url");
//     let value = obj.getAttribute("href");
//     console.log(value);
// }
// function setAtt(){
//     let obj = document.getElementById("url");
//     obj.setAttribute("href","https://www.facebook.com")
// }

//Bulb On/Off

// function handleOn(){
//     let obj = document.getElementById("bulb");
//     obj.setAttribute("src","Images/On.jpg")
// }

// function handleOff(){
//     let obj = document.getElementById("bulb");
//     obj.setAttribute("src","Images/Off.jpg")
// }

// function handleToggle(){
//     let obj = document.getElementById("bulb");
//     let value = obj.getAttribute("src");
//     let tog = document.getElementById("toggle");
//     if(value == "Images/Off.jpg"){
//         handleOn();
//         tog.innerHTML="OFF"
//     }
//     else{
//         handleOff();
//         tog.innerHTML="ON"
//     }
// }