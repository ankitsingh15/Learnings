// buy and sell stock multiple times

/* let arr = [1,2,3,0,2];
function calc(index,buy,memo){
    function calculate(index,buy){
        // if(index===arr.length-1){
        //     if(buy){
        //         return arr[index]
        //     }else{
        //         return 0
        //     }
        // }
        // OR
        if(index===arr.length){
            return 0;
        }
        if(memo[index][buy]!=-1){
            return memo[index][buy];
        }
        if(!buy){
            let t1=-arr[index]+ calculate(index+1,1)
            let t2=calculate(index+1,0)
            memo[index][buy]=Math.max(t1,t2);
            return memo[index][buy];
        }else{
            
            let t1=arr[index]+calculate(index+1,0)
            let t2=calculate(index+1,1)
            memo[index][buy]=Math.max(t1,t2);
            return memo[index][buy];
        }
    }
    return calculate(index,buy,0)
}
let memo=new Array(arr.length).fill(-1).map(item=>{return new Array(2).fill(-1)});
console.log("memp is ",memo);
let ans=calc(0,0,memo);
console.log("max profit is ",ans);
 */


//buy and sell stock with max transaction i.e. capacity
/* let arr =  [1, 3, 2, 8, 4, 9];
let capacity=2;
function calc(index,buy,memo,capacity){
    function calculate(index,buy,capacity){
        // if(index===arr.length-1){
        //     if(buy){
        //         return arr[index]
        //     }else{
        //         return 0
        //     }
        // }
        if(index==arr.length){
            return 0;
        }
        if(memo[index][buy][capacity]!=-1){
            return memo[index][buy][capacity];
        }
        console.log("cac",index,capacity);
        
        if(!buy){
            let t1=-Infinity
            if(capacity>=1){
                t1=-arr[index]+ calculate(index+1,1,capacity-1)
            }
            let t2=calculate(index+1,0,capacity)
            memo[index][buy][capacity]=Math.max(t1,t2);
            return memo[index][buy][capacity];
        }else{
            let t1=arr[index]+calculate(index+1,0,capacity)
            let t2=calculate(index+1,1,capacity)
            memo[index][buy][capacity]=Math.max(t1,t2);
            return memo[index][buy][capacity];
        }
    }
    return calculate(index,buy,capacity)
}
let memo=new Array(arr.length).fill(-1).map(item=>{return new Array(2).fill(-1).map((item)=>{return new Array(capacity+1).fill(-1)})});
console.log("memo i s",memo);

let ans=calc(0,0,memo,capacity);
console.log("max profit is ",ans); */

//sell with cooldown
let arr = [1,2,3,0,2];
function calc(index,buy,memo){
    function calculate(index,buy){
        // if(index===arr.length-1){
        //     if(buy){
        //         return arr[index]
        //     }else{
        //         return 0
        //     }
        // }
        // OR
        //handled index+2 condition. this is the only change
        if(index>=arr.length){
            return 0;
        }
        if(memo[index][buy]!=-1){
            return memo[index][buy];
        }
        if(!buy){
            let t1=-arr[index]+ calculate(index+1,1)
            let t2=calculate(index+1,0)
            memo[index][buy]=Math.max(t1,t2);
            return memo[index][buy];
        }else{
            
            let t1=arr[index]+calculate(index+2,0)
            let t2=calculate(index+1,1)
            memo[index][buy]=Math.max(t1,t2);
            return memo[index][buy];
        }
    }
    return calculate(index,buy,0)
}
let memo=new Array(arr.length).fill(-1).map(item=>{return new Array(2).fill(-1)});
console.log("memp is ",memo);
let ans=calc(0,0,memo);
console.log("memp after is ",memo);

console.log("max profit is ",ans);