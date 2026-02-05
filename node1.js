// console.log("hello welcome to node js");
// a =4;
// b=6;
// console.log(a+b);

// //arrow function
// const demo = (a=0, b=0)=>{
//     return a+b;
// }
// console.log(demo(29,40))



// //callback function 
// //behave like a async i.e parral execution 
// //passing one fun to another function as argument
// //eg 
// function A(){

//     console.log("Hello a Function")
// }

// function B(callback){
//     callback()
//     console.log("Hello function B");
// }
// B(A)

// function m(){
   
    
// }m(hello)
// function d(student){
//   student()
//   console.log("d function")
// }
// d(m)
// ******************************
// const cal=(m, d)=>{
// return m+d
// }
// const add=(md, x,y)=>{
// result=md(20,30)+(x+y)
// console.log("Addition Function", result)
// }
// add(cal,100,200)


// const sub=(x,y)=>{
//     return x-y
// }
// const mul=(substraction,c,d)=>{
//     result=substraction(877,663)-(c-d)
//     console.log("substraction", result)
// }
// mul(sub,875,73)

const m=(x)=>{
return function p(y){
    console.log(x+y)
}
}
m(4)(2)