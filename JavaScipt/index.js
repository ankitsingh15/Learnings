let ls=[1,2,3,5,6];
// let result=ls.map((item)=>{return item*2});
// console.log("mapped result is ",result);
//custom Map implementation
/* Array.prototype.mymap=function(ls){
    for(let i=0;i<this.length;i++){
        this[i]=ls(this[i])
    }
    return this;
}
const myMappedResult=ls.mymap((item)=>{return item*2});
console.log("Custom Map is ",myMappedResult); */

//custom reduce Implementation
/* Array.prototype.myreduce=function(callback,initialValue){
    if(typeof callback!="function"){
        console.log("callback should a function for reduce method ");
        return;
    }
    sum=initialValue;
    for(let i=0;i<this.length;i++){
        sum=callback(sum,this[i])
    }
    return sum;
}

const reducedResult=ls.myreduce((prev,curr)=>{return prev+curr},0)
console.log("my reduced result is ",reducedResult); */


//Understanding Call How it works internally
/* let realName={
    name:"Ankit"
}
let example={
    name:"jojo",
    func:function(age){
        console.log(`student name is ${this.name} and age is ${age} `)
    }
}
example.func.call(realName,30); */



/* function Car(name){
    console.log("car name and price  is ",name,this.price);
}
const CarProp={
    price:"3000"
}
Function.prototype.myCall=function(obj,...args){
    obj.func=this;
    obj.func(...args)
}
Function.prototype.myApply=function(obj,[...args]){
    obj.func=this;
    obj.func(...args)
}
Car.myCall(CarProp,"mercedes");
Car.myApply(CarProp,["Applying"]) */


//bind example custom
/* let obj={
    name:"Ankit"
}
function myName(age,gender){
    console.log(` name is ${this.name} and age is ${age} and gender is ${gender}`)
}

Function.prototype.myBind=function(obj,...args){
    obj.func=this;
    return function(...args1){
        return obj.func(...args,...args1)
    }
}
// let func=myName.bind(obj);
let func=myName.myBind(obj,12)
func("male"); */