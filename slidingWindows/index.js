//longest repeating character replacement
// in the window have the maxLength from the map (windowSize-maxLength)>k then we should pop and increase i
//binary subarray with sum => find all subarrays with sum<=N and and sum <=N-1 then subtract  
//count number of nice subarrays has same logic 
//Number of substring containing all three characters take count for all the characters and
// when all are found count the minimun Charcter index +1 as the count

/* let s=AABABBA;
let k=1;
let i=0;
let j=0;
let mp=new Map();
let maxRepeatingChar=-Infinity;
while(j<s.length){
    if(mp.has(s[j])){
        mp.set(s[j],mp.get(s[j])+1)
    }else{
        mp.set(s[j],1)
    }
    let maxCount=Math.max(...mp.values());
    while((j-i+1)-maxCount>k){
        if(mp.get(s[i])===1){
            mp.delete(s[i])
        }else{
            mp.set(s[i],mp.get(s[i])-1);
        }
        i+=1;
        maxCount=Math.max(...mp.values());
    }
    maxRepeatingChar=Math.max(maxRepeatingChar,j-i+1);
    // console.log("i j maxRepeatingChar ",i,j,maxRepeatingChar,maxCount,mp)
    j+=1;
}
console.log("maxRepeating Character is ",maxRepeatingChar); */


//count number of nice subarrays
/* let nums = [1,1,2,1,1];
let k=3;
if(k==0){
    return;
}
let count1=calcCountWithN(nums,k);
let count2=calcCountWithN(nums,k-1);
console.log("count 1,2 is ",count1,count2);
console.log("ans is ",count1-count2);
function calcCountWithN(nums,k){
    let i=0;
    let j=0;
    let count=0;
    let sum=0;
    while(j<nums.length){
        sum+=(nums[j]%2);
        while(sum>k){
            sum-=(nums[i]%2);
            i+=1;
        }
        count+=(j-i+1);
        // console.log("nums and k is ",i,j,sum,count,k)
        j+=1;
    }
    return count;
}
 */


//binary subarray with sum
// find <=n and <=n-1 bcoz extra zero are missed with i and j. For every increase in j the subsequences are increased by (j-i+1)
function calculate(nums,goal){
    if(goal<0){
        return 0;
    }
    let i=0;
    let j=0;
    let count=0;
    let subarrays=0;
    while(j<nums.length){
        count+=nums[j];
        while(count>goal){
            count-=nums[i];
            i+=1;
        }
        subarrays+=(j-i+1);
        j+=1;
    }
    return subarrays;
}

let c1=calculate(nums,goal);
let c2=calculate(nums,goal-1)
return c1-c2;