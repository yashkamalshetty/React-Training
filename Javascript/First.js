// if(true){
    // var x=10;
    // console.log("X: ",x);
    // var x=20;

    // const x = 10;
    // console.log("X: ",x);
    // x=20;
    // console.log(x);
    // let x=123;
    // console.log(typeof(x));

//     let x=true;
//     let y=null;
//     let z;
//     let a = 123412341234123412341234123412341234123412341234123411n;

//     console.log(typeof(x));
//     console.log(typeof(y));
//     console.log(typeof(z));
//     console.log(typeof(a));
// }

// console.log("x :",x);

// let x = 10;
// let y = "10";
// console.log(x==y);
// console.log(x===y);

// let x = 10;
// let y = "10";
// console.log(x!=y);
// console.log(x!==y);

// let age = 23;
// (age>20) ? console.log("Elligible") : console.log("Not Elligible");


// let choice = 5;

// switch(choice){

//     case 1: console.log("Case 1 Executed..");
//             break;

//     case 2: console.log("Case 2 Executed..");
//             break;

//     case 3: console.log("Case 3 Executed..");
//             break;

//     case 4: console.log("Case 4 Executed..");
//             break;

//     default: console.log("Enter valid choice..");

// }

// let a = 12321;
// let rev = 0;
// let n = 12321;
// while(n>0){
//     rev = rev*10 + n%10;
//     n = Math.floor(n/10);
// }
// if(rev == a){
//     console.log("It is a palindrome");
// }
// else{
//     console.log("It is not a palindrome");
// }
// let n = a.toString().length;
// console.log(n);

//Q. Program to generate all palindrome numbers from 1 to 1000

// for(let i=0;i<1000;i++){
//     let rev = 0;
//     let n = i;
//     while(n>0){
//         rev = rev*10 + n%10;
//         n = Math.floor(n/10);
//     }
//     if(rev == i){
//         console.log(i);
//     }
// }

// Check if the given no is prime or not in function
// function IsPrime(a) {
//     let flag = true;
//     for(let i=2;i<=a/2;i++){
//         if(a%i==0){
//             flag=false;
//             break;
//         }
//     }
//     if(flag){
//         return true;
//     }
//     else{
//         return false;
//     }
// }

// for(let i=2;i<1000;i++){
//     if(IsPrime(i) == true){
//         console.log(i);
//     }
// }

// Without Function
// for(let i=2;i<1000;i++){
//     let flag = true;
//     for(let j=2;j<=i/2;j++){
//         if(i%j==0){
//             flag=false;
//             break;
//         }
//     }
//     if(flag){
//         console.log(i);
//     }
// }

//arrays

// let num = [10,20,30,40,50];
// console.log(num);

// let num = new Array(10,20,30,40);
// console.log(num);

// let data = [10,20,30,10,20,10,"hello",true];
// console.log(data[0]);

// data[1] = 100;
// console.log(data);

// console.log(data.length);

// for(let i=0;i<data.length;i++){
//     console.log(data[i]);
// }

// for(let x of data)
// {
//     console.log(x);
// }

// data.push(200);
// console.log(data);

// data.unshift(400);
// console.log(data);

// data.pop(data);
// console.log(data);
// data.shift(data);
// console.log(data);

// console.log(data.indexOf(10));
// console.log(data.lastIndexOf(10));

//let data = [9,6,40,70,10,80,20,30,50];
// console.log(data);
// data.sort();   works only when the data is of same digits
// console.log(data);
// data.reverse();
// console.log(data);

// let data = [10,200,300,210,1,100,5];
// console.log(data);

// for(let i=0;i<data.length;i++){
//     for(let j=0;j<=data.length-i-1;j++)
//     {
//         if(data[j]<data[j+1]){
//             temp=data[j];
//             data[i]=data[j+1];
//             data[j+1]=temp;
//         }
//     }
//  }
//  console.log(data);