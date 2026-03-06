// IMP for counting the number of sequences use return as 0 and 1.
//also if 0 is included in the range then the base condition changes as check at index 0 if it's 0 return 2 0,0,2 =>{0,2},{0,0,2}. 
// check if taget is 0 or target == arr[0] i.e. normal base conditon but check at index 0; retun 1 else 1 otherwise




// frog jump with distance of 2
/* heights = [7, 5, 1, 2, 6]
function calcMaxJump(arr,index){
    if(index===arr.length){
        return 1;
    }
    console.log("index is ",index)
    if(index==arr.length-1){
        return 0;
    }
    let jump1=Math.abs(arr[index]-arr[index+1]) + calcMaxJump(arr,index+1);
    if(index<arr.length-2){
        jump1=Math.min(jump1,Math.abs((arr[index]-arr[index+2])) +calcMaxJump(arr,index+2));
    }
    console.log("index and jump is ",index,jump1);   
    return jump1;
}
const result=calcMaxJump(heights,0,0);
console.log("result is ",result); */

//frog jump with k distance
/* let heights=  [10, 5, 20, 0, 15];
let k=2;
function calcMaxJump(arr,index,k){
    if(index===arr.length){
        return 1;
    }
    console.log("index is ",index)
    if(index==arr.length-1){
        console.log("return in length");
        return 0;
    }
    let minJump=Infinity;
    for(let i=1;i<=k;i++){
        let jump=Infinity;
        if((index+i)<arr.length){
            jump=Math.abs(arr[index]-arr[index+i]) + calcMaxJump(arr,index+i,k);
        }
        minJump=Math.min(minJump,jump);
        console.log("jump and min jump ",jump,minJump,i);
    }   
    return minJump;
}
const result=calcMaxJump(heights,0,k);
console.log("result is ",result); */


//house robber
/* let money = [2, 1, 4, 9];
function calcMoney(arr,index,n){
    if(index==n){
        return 0
    }
    if(index==n-1){
        return arr[index];
    }
    let money=calcMoney(arr,index+1,n)
    if(index<n-1){
        money=Math.max(money,arr[index]+calcMoney(arr,index+2,n))
    }
    return money;
}
console.log("max looted money is ",calcMoney(money,1,money.length)); */

//subset sum with target
/* let arr = [3, 34, 4, 12, 5, 2];
let target=30;
function calcSubset(arr,index,target,memo){
    function calculate(index,target){
        if(index===0){
            if(target===0 || target===arr[index]) return true;
            return false
        }
        console.log("index and target is ",index,target);
        if(memo[index][target]!=-1){
            return memo[index][target];
        }
        let notTake=calculate(index-1,target);
        let take=false;
        if(arr[index]<=target){
            take= calculate(index-1,target-arr[index]);
        }
        memo[index][target]= take || notTake;
        return memo[index][target]
    }
    return calculate(index,target)
}
let memo=new Array(arr.length).fill(-1).map(()=>new Array(target+1).fill(-1));

console.log("memo array is ",memo);
console.log("subset exists ",calcSubset(arr,arr.length-1,target,memo)) */


//bottomUp approach
/* let arr =[1, 2, 7, 3];
let t=10;
let dp=new Array(arr.length).fill(false).map(()=>new Array(t+1).fill(false));

//for target===0 put all of them as true
for(let i=0;i<arr.length;i++){
    dp[i][0]=true;
}
//base case of target===arr[index]
for(let i=1;i<=t;i++){
    if(arr[0]===i){
        dp[0][i]=true;
    }
}
console.log("base case is ",dp);
for(let index=1;index<arr.length;index++){
    for(let target=1;target<=t;target++){
       let notTake=dp[index-1][target];
        let take=false;
        if(arr[index]<=target){
            take= dp[index-1][target-arr[index]];
        }
        dp[index][target]= take || notTake;
    }
}

console.log("exists subset sum is ",dp,dp[arr.length-1][t]) */

/* 
let arr= [1, 6, 11, 5];
let total=0;
arr.forEach(item=>{return total=item+total});
console.log("total is ",total);

let memo=new Array(arr.length).fill(false).map(item=>{return new Array(total+1).fill(false)});
for(let i=0;i<arr.length;i++){
    memo[i][0]=true;
}
if(arr[0]<total){
    memo[0][arr[0]]=true
}
for(let i=1;i<arr.length;i++){
    for(let target=1;target<=total;target++){
        let notTake=memo[i-1][target]
        let take=false;
        if(arr[i]<=target){
            take=memo[i-1][target-arr[i]]
        }
        memo[i][target]=take||notTake
    }
}
let minDiff=Infinity;
for(let i=1;i<=Math.floor(total/2);i++){
    if(memo[arr.length-1][i]===true){
        let rem=total-i;
        minDiff=Math.min(minDiff,Math.abs(rem-i))
    }
}    
console.log("minDiff is ",minDiff); */
       

// Partitions with Given Difference
//count number of partitions
/* let arr=  [1,3,3,2,1];
let d=5;
let sum=0;
arr.forEach((item)=>{return sum=sum+item})
goal=(sum+d)/2
//base condition
if((sum+d)%2!=0) console.log("Odd number found. return from here");
console.log("goal is ",goal);
function calcGoal(arr,index,target,mini){
    if(index==0 ){
        if(target===0 && arr[0]===0) return 2;
        if(target===0 || arr[0]===target) return 1;
        return 0;
    }
    if(mini[index][target]!=-1){
        return mini[index][target];
    }
    let notTake=calcGoal(arr,index-1,target,mini);
    let take=0;
    if(arr[index]<=target){
        take=calcGoal(arr,index-1,target-arr[index],mini);
    }
    mini[index][target]=take+notTake
    return take+notTake
}
let mini=new Array(arr.length).fill(-1).map(()=>{return new Array(goal+1).fill(-1)})
let ans=calcGoal(arr,arr.length-1,goal,mini);
console.log("number of ways are",ans); */



//Minimum number of coins to make a target
/* function calcCoins(arr,index,target,memo){
    function calculate(index,target){
        if(index===0){
            if(target%arr[index]===0){
                return target/arr[index]
            }
            return Infinity;
        }
        if(memo[index][target]!=-1){
            return memo[index][target]
        }
        //nottake
        let right=calculate(index-1,target)
        let left=Infinity
        if(arr[index]<=target){
            left=calculate(index,target-arr[index])+1;
        }
        memo[index][target]=Math.min(left,right);
        return memo[index][target];
    }
    return calculate(index,target)
}
let coins = [1,2];
let amount = 2;
let memo=new Array(coins.length).fill(-1).map((item)=>new Array(amount+1).fill(-1))
let ans=calcCoins(coins,coins.length-1,amount,memo)
console.log("number of coins required are ",ans); */


//bottom-up Approach
/* let dp=new Array(coins.length).fill(Infinity).map((item)=>new Array(amount+1).fill(Infinity))
for(let target=0;target<=amount;target++){
        dp[0][target]= target/coins[0]
}

for(let index=1;index<coins.length;index++){
    for(let target=1;target<=amount;target++){
        let right=dp[index-1][target]
        let left=Infinity
        if(coins[index]<=target){
            left=dp[index][target-coins[index]]+1;
        }
        dp[index][target]=Math.min(left,right);
    }
}
console.log("result is ",dp[coins.length-1][amount]); */


//Number of ways to make coins target
/* function calcCoins(arr,index,target,memo){
    function calculate(index,target){
        if(index===0){
            if(target%arr[index]===0){
                return 1
            }
            return 0;
        }
        if(memo[index][target]!=-1){
            return memo[index][target]
        }
        //nottake
        let right=calculate(index-1,target)
        let left=0
        if(arr[index]<=target){
            left=calculate(index,target-arr[index]);
        }
        memo[index][target]=left+right;
        return memo[index][target];
    }
    return calculate(index,target)
}
let coins =  [5];
let amount = 5;
let memo=new Array(coins.length).fill(-1).map((item)=>new Array(amount+1).fill(-1))
let ans=calcCoins(coins,coins.length-1,amount,memo)
console.log("number of coins required are ",ans) */



//here we've shifted the index 1 to right to make it same for tabulation. 
/* function calc(str1,str2,memo){
    function calculate(i,j){
        if(i===0 || j===0){
            return 0;
        }
        if(memo[i][j]!=-1){
            return memo[i][j]
        }
        //take
        //here in lcs we take if else bcoz no need to recheck if characters match
        if(str1[i-1]===str2[j-1]){
            return memo[i][j]=1+calculate(i-1,j-1)
        }else{
            //not-
        
            return memo[i][j]=Math.max(calculate(i-1,j),calculate(i,j-1))
        }
    }
    return calculate(str1.length,str2.length)  //passing the string length directly and comparing with i-1 and j-1
}

let str1 = "bdefg";
let str2 = "bfg"
let memo=new Array(str1.length+1).fill(-1).map((item)=>new Array(str2.length+1).fill(-1))
let ans=calc(str1,str2,memo);
console.log("lcs is ",ans); */


/* let dp=new Array(str1.length+1).fill(-1).map((item)=>new Array(str2.length+1).fill(-1));
for(let i=0;i<str1.length;i++){
    dp[i][0]=0;
}
for(let j=0;j<str2.length;j++){
    dp[0][j]=0;
}
for(let i=1;i<=str1.length;i++){
    for(let j=1;j<=str2.length;j++){
        if(str1[i-1]===str2[j-1]){
            dp[i][j]=1+dp[i-1][j-1]
        }else{
            dp[i][j]=Math.max(dp[i-1][j],dp[i][j-1])
        }
    }
}
console.log("max length is ",dp[str1.length][str2.length]); */


//longest common substring
//use the tabular way of longest common subsequence just remember in else case when they do not match put 0. just check i and j and do 1plus
/* let str1 = "abcde"; 
let str2 = "abfce";
 
function calc(str1,str2,obj){
    var maxLength=0;
    function calculate(i,j,obj){
        if(i<0 || j<0){
            return 0;
        }   
        if(str1[i]===str2[j]){
            obj=obj.ans+1
            maxLength=Math.max(maxLength,obj.ans)
            return calculate(i-1,j-1,obj)
        }else{
            calculate(i,j-1,obj=obj.ans=0);
            calculate(i-1,j,obj=obj.ans=0);
            return;
        }
    }
    calculate(str1.length-1,str2.length-1,obj);
    console.log("max Length i s",maxLength);
    
    return obj;
}

let obj={ans:0}
let result=calc(str1,str2,obj)
console.log("max substring is ",result);
 */



//count number of substring t that are present in s.
/* function calc(str1,str2,memo){
    function calculate(i,j){
        if(j===0){
            return 1
        }
        if(i===0){
            return 0;
        }

        if(memo[i][j]!=-1){
            return memo[i][j]
        }
        //take
        //here in lcs we take if else bcoz no need to recheck if characters match
        if(str1[i-1]===str2[j-1]){
            return memo[i][j]=calculate(i-1,j-1)+calculate(i-1,j);
        }else{
            //not-
        
            return memo[i][j]=calculate(i-1,j)
        }
    }
    let ans=calculate(str1.length,str2.length)  //passing the string length directly and comparing with i-1 and j-1
    return ans;
}

let str1 = "babgbag";
let str2 = "bag"
let memo=new Array(str1.length+1).fill(-1).map((item)=>new Array(str2.length+1).fill(-1))
let ans=calc(str1,str2,memo);
console.log("lcs is ",ans); */





let coins=[9, 6, 5, 1];
let sum=19;

function calculate(coins,target,dp){
    function calc(index,target){
        if(index==0){
            if(target%coins[0]==0){
                return target/coins[0] 
            }else{
                return Infinity;
            }
        }
        if(target<0){
            return Infinity
        }
        if(dp[index][target]!=-1){
            return dp[index][target]
        }
        let included=Infinity;
        // notake
        let excluded=calc(index-1,target)
        if(target>=coins[index]){
            included=Math.min(1+calc(index,target-coins[index]),calc(index-1,target))
        }
        dp[index][target]=Math.min(included,excluded);
        return dp[index][target];
    }
    return calc(coins.length-1,target)
}
let dp=new Array(coins.length).fill(-1).map(()=>new Array(sum+1).fill(-1));
let ans=calculate(coins,sum,dp);

console.log("minimum coins are",ans);
