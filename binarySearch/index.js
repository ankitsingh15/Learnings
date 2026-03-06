let k = 2;
let nums =  [4, 2, 1, 3, 6];
nums=nums.sort((a,b)=>a-b);
console.log("nums is ",nums);

let start=Infinity;
for(let i=1;i<nums.length;i++){
    start=Math.min(start,nums[i]-nums[i-1]);
}
let end=nums[nums.length-1]-nums[0];
let ans=0;
while(start<=end){
    let mid=Math.round((start+end)/2);
    let cows=1;
    let i=1;
    let prev=nums[0]
    while(i<nums.length){
       if((nums[i]-prev)>=mid){
        prev=nums[i];
        cows+=1;
       }
       i+=1;
    } 
    console.log("",start,end,mid,cows)
    if(cows<k){
        end=mid-1;
    }else{
        ans=Math.max(ans,mid)
        start=mid+1;
    }
}

console.log("max of min distance is ",ans)