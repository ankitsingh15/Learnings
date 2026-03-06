/* let arr= [10, -10, 20, 30];
let k = 5;
let mp={}
mp[0]=-1;
let sum=0;
let longest=0;
for(let i=0;i<arr.length;i++){
    sum+=arr[i];
    if(!mp[sum]){
        mp[sum]=i;
    }
    if(mp[k-sum]){
        longest=Math.max(i-mp[k-sum])
    }
}
console.log("longest subarray is ",longest);
 */

//rotate array by k positions
let nums=[1,2,3,4,5,6,7]
let k=3;
let actualK=k%nums.length;
actualK=nums.length-actualK;
console.log("actual k is ",actualK);
function swap(arr,i,j){
    while(i<j){
        let temp=arr[i];
        arr[i]=arr[j];
        arr[j]=temp;
        i+=1;
        j-=1;
    }
    return arr;
}
swap(nums,0,actualK-1);
swap(nums,actualK,nums.length-1);
swap(nums,0,nums.length-1)
console.log("rotated nums is ",nums)




// pending practices
/* const arr=[
//revision
"Trapping Rain Water",
"cycle in directed using dfs,bfs(topological sort)",
"cycle in undirected using dfs(parent check)",
"Rearranging Fruits",
"Simplify Path",
"Min Stack",
"Find Peak Element",
"Edit Distance",
"Unique Paths II",
"permutations"





//to check for solution
"Candy",
"minimum asbsoulte difference in bst",
"Minimum Number of K Consecutive Bit Flips",
"Longest palindromic subtring"

] */



//Graph Loop Traversals.
//undirected using bfs and dfs simple approach take node and parent. Check if visted and the edge is not coming from parent
//for checking cycle in direct graph use DFS approach of visited and pathVisited
//Eventual safe nodes => maintain extra check array which would set 0 while finding the loop
// Course Schedule II - Topological sort bfs using indegree.












let var1=new Promise((resolve,reject)=>{
    let t=100;
    console.log("helloworld");
    setTimeout(()=>{
        console.log("timeoutSuccedded");
        resolve("success")
    },2000)
    // resolve("Succedded");
    // reject("failed");
})

async function var2(){
    return new Promise(async (resolve,reject)=>{
        setTimeout(()=>{
            reject('failed')
        },3000);
    })

}



//either we can handler promise callback with .then and .catch or else we can use await inside try catch block to handle promise
// console.log(var1.then((message)=>{
//     console.log(message)
// }).catch((error)=>{
//     console.log(error)
// }));

/* async function promiseHandler(params) {
    try {
        const result=await var1;
        console.log(result);
    } catch (error) {
        console.log('error',error)
    }
}
promiseHandler(); */


//it runs all the passed promises concurently 
Promise.allSettled([var1,var2()]).then(([result1,result2])=>{
    console.log("promises response are ",result1,result2);
}).catch((err)=>{
    console.log("error is ",err)
})


console.log("binary",parseInt("12",2));


class Car{
    constructor(brand,model){
        this.brand=brand;
        this.model=model;
        this.isEngineOn=false;
        this.currentSpeed=0;
    }
    startCar(speed){
        console.log("Starting the car with brand and model",this.brand,this.model);
        this.isEngineOn=true;
        this.speed=speed;
    }
}

class ManualCar extends Car{
    constructor(brand,model){
        super(brand,model)
        this.setGear=0;
    }
    shiftGear(gear){
        this.setGear+=gear;
        console.log(`gear increased to ${this.setGear}`);
    }
    startCar(){
        console.log("overrided method call");
    }
}

var manualObj=new ManualCar("Toyota","TY12");
manualObj.startCar(50);
manualObj.shiftGear(1)