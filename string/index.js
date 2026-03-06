//anagram in string

let target=['tac','taac','act','pat']
let s='cat';
let arr=new Array(25).fill(-1);
for(let i=0;i<s.length;i++){
    arr[s[i].charCodeAt(0)-'a'.charCodeAt(0)]+=1;
}
console.log("arr is",arr);