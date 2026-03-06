
let nums =   [10, 9, 2, 5, 3, 7, 101, 18];

/* function calc(nums,prev,index,memo){
    function calculate(prev,index){
        if(index==nums.length){
            return 0;
        }
        if(memo[prev+1][index]!=-1){
            return memo[prev+1][index];
        }
        let left=-Infinity;
        if(prev==-1 || nums[prev]<nums[index]){
            left=1+calculate(index,index+1)
        }
        let right=calculate(prev,index+1);
        memo[prev+1][index]=Math.max(left,right);
        return memo[prev+1][index];
        
    }
    return calculate(prev,index)
}
let memo=new Array(nums.length+1).fill(-1).map((item)=>{return new Array(nums.length).fill(-1)})
let ans=calc(nums,-1,0,memo)
console.log("answer is ",ans); */

//tabular approach for above problem. This will
let dp=new Array(nums.length+1).fill(0).map((item)=>{return new Array(nums.length+1).fill(0)})
for(let index=nums.length-1;index>=0;index--){
    for(let prev=index-1;prev>=-1;prev--){
        let left=-Infinity;
        if(prev==-1 || nums[prev]<nums[index]){
            left=1+dp[index+1][index+1]
        }
        let right=dp[prev+1][index+1]
        dp[prev+1][index]=Math.max(left,right);
    }
}
console.log("max length is ",dp[-1+1][0])
console.log("dp is ",dp)