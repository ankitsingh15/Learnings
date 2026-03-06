function calc(index,sum){
    if(index==0){
        if(arr[index]==0 && sum==0) return 2;
        if(sum===0) return 1;
        return 0;
    }
    //not Take
    let count=0;
    count+=calc(index-1,sum);
    if(arr[index]<=sum){    
        count+=calc(index-1,sum-arr[index])
    }
    return count;
}    
let arr=[0,1,1,1,1];
let d=2;
let arraySum=arr.reduce((curr,prev)=>{return prev+curr},0);
let result=calc(arr.length-1,(arraySum+d)/2);
console.log("result is ",result);
return result;