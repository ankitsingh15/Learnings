// Global Execution context(GEC)=> as GEC is created window points to this
// method and variables which are not inside other method are attached to window object and can be referrenced using window or this
//hoisting is for functions and var keywords where they are initalised with undefined-(Placeholder) in memory phase in GEC
//let and const are also undefined but they are in temporal dead zone state and decalared in some other memory space (Not Window or this space)
// 
// HEART of Closure
// lexical environment function b(){ let a=10; function c(){console.log(a) }}
// here while allocting memory phase of c it has lexical scope of parents in memory space as well=> *****Scope Chain******* finding it in lexical env of parent. Denoted by closure with lexical variables
//here function b will have lexical env of the window.
// closure advantage: currying,keeping variables private
// disadvantage: waste of memory as it keeps lex parent variables all together

//let and const are in temporal dead zone they are also undefined but in different memory phase. cannot access a before initalization

// js engine has access to webApis which has timer apicall console and many more functionalies. The V8 js engine with the help of event loop has access to all feature or chrome webApis

// Syntax,TypeError and reference error
/* const a
Uncaught SyntaxError: Missing initializer in const declarationUnderstand this error
const a=100;
a=40;
Uncaught TypeError: Assignment to constant variable. */

/* console.log(d);
let d=100;
Uncaught ReferenceError: d is not defined */

// let and const are block scope
/* var c=40;
let a=100;
{
    let a=10;
    const b=20;
    var c=30;
} */
// console.log(a,c)
// c will be 30 bcoz it will change the global reference
// 3 memory spaces=> Global where c is present, Block Scope where a is placed and script memory space where let a=100 is placed.

// this points to globalObject which can be different for different js runtime env. Here globalObject is window, it is global in nodejs and so on. Global name Object for nodejs env.
// this inside non-strict mode-(this substituion)
//If the value of this is undefined or null It will be replaced by globalObject in nonstrict Mode
// the value of this depends on how the method is called.
//Arrow function do not have there own this. They retain the value of the enclosing lexical context
//this inside DOM elements=> Reference to the Html elements
function abc(){
    console.log("fas",this); //globalObject bcoz it is undefined but in strict mode this will be undefined
}
abc();

const obj = {
  name: "Ankit",
  test:function normal() {
    //this==obj  for normal functions this will be equal to the object from where it is called
    let name="anuj"
    console.log("normal:", this.name);
  },

  arrow: () => {
    //this will point to outer scope of obj
    console.log("arrow:", this.name);
  },

  nested: function () {
    //this==obj
    let age=35;
    const innerNormal = function () {
        // will point to window object bcoz not called with obj.innerNormal();
      console.log("innerNormal:", this.name,age);
    };
    const innerArrow = () => {
        // will point to scope outer than "nested" function i.e. the obj
      console.log("innerArrow:", this.name,age);
    };

    innerNormal();
    // innerNormal.call(this);
    innerArrow();
  }
};

obj.test()
obj.arrow();
obj.nested();

//class base naming convention
/* class Counter{
    constructor(){
        this.count=0;
    }
    increment(){
        this.count+=1;
        console.log(this.count);
        return this.count;
    }
    decrement(){
        this.count-=1;
        console.log(this.count);
        return this.count
    }
}
console.log(this.count);

var obj=new Counter();
console.log(obj.increment());
console.log(obj.increment());
console.log(obj.decrement()); */




makePizza();
function makePizza(){
    //core , topping, delivery
    core()()();


}
function core(){
    let started="core";
    // console.log("core is ready");
    return function makeToppings(){
        let toppingsTime=started+" Toppings Done ";
        return function deliverPizza(){
            let delivery=toppingsTime+" Ready to deliver ";
            console.log(delivery);
        }
    }
}

//Function Statement
function a(){
    console.log("a is ",a);
}
//Function Expression will follow hoisting should be used after declaration
var b=function(){
    console.log("b called");
}
b();
//Anonymous function function without name
/* function(){

} */
//Named Function Expression
/* var c=function temp(){

}
c(); */
// temp()  this will throw error as temp would not be in global window object.

// parameter and arguments
function d(param1,param2){ //here it is parameter
}
d(5,6) //here it is arguments it is passing

//First class functions=> Functions passed as an arguments to another function is called first class function
// because of closures we should remove the event listners because they can take up lot of memory of the variables enclosed.



//custom map,filter and reduce;
// Arrow Functions do not have there own "this" they point to window object. So u can only use functions below
Array.prototype.customMap=function(callback){
    console.log("this is ",this);
    let newArr=[]
    for(let i=0;i<this.length;i++){
        newArr.push(callback(this[i]));
    }
    return newArr;
}
Array.prototype.customFilter=function(callback){
    let newArr=[]
    for(let i=0;i<this.length;i++){
        if(callback(this[i])){
            newArr.push(this[i]);
        }
    }
    return newArr;
}
Array.prototype.customReduce=function(callback,initialValue){
    for(let i=0;i<this.length;i++){
        initialValue=callback(initialValue,this[i])
    }
    return initialValue;
}


let arr=[1,2,3];
// let newArr=arr.map((item)=>{return item*2});
let newArr=arr.customMap((item)=>{return item*2});
let filterArr=arr.customFilter((item)=>{return item%2==0})
let reduceResult=arr.customReduce((prev,curr)=>{return prev+curr},0)
console.log('newArr',newArr);
console.log('filterArr',filterArr);
console.log('reducedResult',reduceResult);


//custom map bind call
/* let obj={
    name:"Ankit"
}
function checkName(age){
    console.log(age,this.name);
}
// checkName.call(obj,23);
Function.prototype.myMap=function(obj,...params){
    let temp={};
    temp.obj=obj;
    temp.obj.method=this;
    return temp.obj.method(...params);
}
Function.prototype.myApply=function(obj,[...params]){
    let temp={}
    temp.obj=obj;
    temp.obj.func=this;
    return temp.obj.func(...params)
}
Function.prototype.myBind=function (obj,...params){
    let temp={};
    temp.obj=obj;
    temp.obj.func=this;
    return function(...par){
        temp.obj.func(...params,...par);
    }
} */
// checkName.myMap(obj,24);
// checkName.myApply(obj,[24]);
// let f=checkName.myBind(obj,35);
// f();


/* const getEmployee=async function(empId){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if(empId==="anuj"){
                reject("failed to fetch details");
            }
            resolve(`Employee detaills found with ${empId}`)
        },2000);
    })
}

//Promise states pending,fullfilled,rejected
//allSettled waits for all promises to settle either sucess or failed
//all return if any one promise is failing
//race returns first fulfill prmoise
async function handler(){
    Promise.all([getEmployee('ankit'),getEmployee('Amruta'),getEmployee('anuj')])
    .then((res)=>{
        console.log("result array is ",res);
    }).catch((err)=>{
        console.log("failed promise for ",err)
    })
}

handler(); */
