import React, { useEffect, useLayoutEffect, useState } from "react";

export default function LeetCode(){

function NumberInsert(data1,data2){
if(data1.includes(data2)){
    return data1.indexOf(data2)
}else{
    if(data1[0]>data2){
        return 0
    }else{
        for (let index = 0; index < data1.length; index++) {
            if(data1[index +1]>data2){
                return index +1
                break;
            }else if(data1[data1.length]<data2){
                return data1.length
            }
            
        }
    }
}
}
console.log(NumberInsert([1,2,5,6,7,9,10],8),"8776767686")

function SmallestPositive(data){
    let datalength= data.length
    for (let index = 1; index < data[datalength-1]; index++) {
        if(!data.includes(index)){
            return index
        }
        
    }
}
console.log(SmallestPositive([1,2,3,4,6,7,8,9,11,12]),"znvbnghgjhg")

function NumMultiple(data1,data2){
    return Number(data1)* Number(data2).toString()
}
console.log(NumMultiple("123","4"),"hjhjhjk")

function PowerMath(data1,data2){
    return Math.pow(data1, data2)
}
console.log(PowerMath(2.1,3),"trytrtyr")

function SortArraynum(data1,data2){
    let data=data1.concat([data2]).sort()
    console.log(data,"gjffhfh58585")
    // return data
}
console.log(SortArraynum([[1,3],[6,9]],[2,5]),"66666")

function LastStringLength(data){
    let Array=data.split(' ')
    let filterData=Array.filter((dataar)=>dataar!="")
    return filterData[filterData.length-1].length
}
console.log(LastStringLength("luffy is still joyboy"),"76767hghjg")

function ArrayAdd(data){
let join=data.join('')
let add=Number(join) + 1
let String=add.toString()
return String.split('')
}
console.log(ArrayAdd([1,3,9]),"zzxccvvv")

function SquartRoot(data){
for (let index = 0; index < data; index++) {
   if(index * index > data){
    return index-1
   }
    
}
}
console.log(SquartRoot(168),"ooooioioi")

function ArraySortRemove(data1,data2){
let Array= data1.concat(data2).sort()
return Array.filter((data)=> data !=0)
}
console.log(ArraySortRemove([1,2,3,0,0],[2,5,7]),"ggggghghghg")

function FindMax(data){
let max=0
for (let index = 0; index < data.length; index++) {
    if(data[index+1] - data[index]>max)
        max=data[index+1] - data[index]
}
return max
}
console.log(FindMax([3,3,5,0,0,3,1,4]),"kjkhjhkjk")

function LargestConNumber(data){
let Array=[...new Set (data)].sort()
var max=0
for (let index = 0; index < Array.length; index++) {
    console.log(Array,index,"98768768798",Array[index])
    if(index== Array[index]){
    max=index
// break;
}else{
    max=index-1
    break
}
}
return max
}
console.log(LargestConNumber([0,3,7,2,5,8,6,0,1]),"adsfdf65767")

function NonRepeat(data){
    let Array=[]
for (let index = 0; index < data.length; index++) {
   const datafil=data.filter((data2)=>data2== data[index])
   console.log(datafil,"datafil")
   if(datafil.length==1){
    Array.push(data[index])
   }
    
}
return Array
}
console.log(NonRepeat([2,1,4,2,3,4,1,6,7,3]),"76567565")

function ArrayReverseFirst(data){
let reve= data.reverse()
let pope=reve.pop()
let datapope= data.unshift(pope)
return data
}
console.log(ArrayReverseFirst([1,2,3,4,5]),"dhfjgjhg")

function InsertionSort(data){
    return data.sort()
}
console.log(InsertionSort([-1,-5,-2,0,8,3,2,4]),"jhghjhkjh")

function GraphHigest(data){
    let hightest=0
const datahigh= data.map((data1)=>{if(data1[1]>hightest){hightest=data1[1]}})
    return hightest
}
console.log(GraphHigest([[1,1],[3,2],[5,3],[4,1],[3,7],[2,3],[1,4]]),"qgudgshhb")

function ReverseStringArray(data){
return data.split(' ').reverse().join(' ')
}
console.log(ReverseStringArray("the sky is blue"),"886757586")

function IndexFind(data1,data2){
    return data1.indexOf(data2)
}
console.log(IndexFind([4,5,6,7,0,1,2],2),"qoooooooo")

function ArrayHig(data){
    let hightest=0
const datafil=data.map((data3)=>{
if(data3>hightest){
    hightest=data3
}
})
return data.indexOf(datafil)
}
console.log(ArrayHig([1,2,1,3,5,6,4]),"yrrewtthjhghfh")

function ArrayPolice(data){
    let amout=0
   for (let index = 0; index < data.length; index++) {
    if(index % 2==0){
        amout+=data[index]
    }
   }
   return amout
}
console.log(ArrayPolice([2,7,9,3,1]),"eipoipojlj")

function ArrayPrime(data){
let Array=[]
for (let index = 2; index <= data; index++) {
  let count =0
  for (let index1 = 2; index1 <= index; index1++) {
    if (index%index1 ==0) {
        count+=1
    }
    
  }
  if(count<=1){
    Array.push(index)
  }
}
return Array
}
console.log(ArrayPrime(50),"oetyyutyjgjhg")


function StringIndex(data1,data2){
    return data1.indexOf(data2)
 }
 const haystack = "leetcode"
 const needle = "etc"
 console.log(StringIndex(haystack,needle),"pipoipoii")
 
 function NumberInd(data,data1){
     return data.indexOf(data1)
 }
 console.log(NumberInd([4,5,6,7,0,1,2],1),"lkjkjjkjklj")

function NumberCombination(data){
let Array=[]
for (let index = 1; index < data-2; index++) {
 for (let index1 = index+1; index1 <data-1; index1++) {
   for (let index2 = index1+1; index2 < data; index2++) {
    let a=index
    let b=index1
    let c=index2
    if(a+b+c == data){
        Array.push([a,b,c])
    }
   }
 }    
}
return Array
}
console.log(NumberCombination(21),"lkljkjkljlj")

function ArraySame(data){
    let count=0
 for (let index = 0; index < data.length; index++) {
    const data1= data.filter((data2)=>data2==data[index])
    if(data1.length>1){
        count+=1
    }
 }
 if(count==0){
    return true
 }else{
    return false
 }
}
console.log(ArraySame([1,2,3,1]),"gggggggggggg")

function NumberString(data){
return eval(data)
}
console.log(NumberString("(1+(4+5+2)-3)+(6+8)"),"lklklklklk")

function NumberCheck(data){
let num=0
for (let index = 0; index < data.length+1; index++) {
    if(!data.includes(index)){
        num=index
        break
    }
    
}
return num
}
console.log(NumberCheck([9,6,4,2,3,5,7,0,1]),"dgfgfgfgfgfg")

useEffect(()=>{
setTimeout(()=>
    console.log("gfghhjgjghjkgkjg")
,500)
console.log("gfghhjgjghjkgkjg123")
},[])

useLayoutEffect(()=>{
    setTimeout(()=>
        console.log("gfghhjgjghjkgkjg456")
    ,500)
    console.log("gfghhjgjghjkgkjg789")
},[])

function NumberSplite(data){
let spt=data.toString().split('')
let count=0
for (let index = 0; index < spt.length; index++) {
    count+=Number(spt[index])
}
return count
}
console.log(NumberSplite(768),"878978978778")

function NumberAdditive(data){
let data1=data.split('')
let check=true
for (let index = 0; index < data1.length-2; index++) {
    console.log(data1[index]+data1[index +1],data1[index+2],"9876868798")
        if(Number(data1[index]) + Number(data1[index +1]) !== Number(data1[index+2])){
            check=false
            break
        }
}
return check
}
console.log(NumberAdditive("112358"),"9876868798")
// https://leetcode.com/problems/remove-duplicate-letters/
function StringDupRemove(data){
let data1=data.split('')
let data2=new Set(data1)
return Array.from(data2).join('')
}
console.log(StringDupRemove("cbacdcbc"),"hgjkhkjh768686")

function FourPower(data){
let check=true
for (let index = 0; index < data; index++) {
    if(4**index== data){
        check=true
        break
    }else if(4**index >data){
        check=false
        break
    }
}
return check
}
console.log(FourPower(15),"ljjjjjjjjjjj")

function VewolsString(data){
    let data1=data.split('')
    let vowels=['a','e','i','o','u','A','E','I','O','U']
    let Array=[]
    for (let index = 0; index < data1.length; index++) {
        if(vowels.includes(data1[index])){
            Array.push(data1[index])
        }
        
    }
    return Array
}
console.log(VewolsString("IceCreAm"),"8786986667555")

function Flatarray(data){
let Array=data.flat(Infinity)
return Array
}
// console.log(Flatarray([[1,5,9],[10,11,13],[12,13,15]]),"5fgf676")
console.log(Flatarray([[[1,5,9],[7,3,4]],[8.2,7]]),"5fgf676")

function ArrayTwoNum(data){
let Array=[]
for (let index = 0; index < data.length; index++) {
    let filterdata= data.filter((data1)=> data1 == data[index])
    if(filterdata.length >=2 && !Array.includes(data[index])){
        Array.push(data[index])
    }
}
return Array
}
console.log(ArrayTwoNum([4,3,2,7,8,2,3,1]),"hklklklkklk")

function ArrayNumContinue(nums) {
    let count=0
    for(let i=0;i<nums.length;i++){
        let count1=1
        if(nums[i]==1){
        for(var n=i+1;n<nums.length;n++){
            if(nums[n]==1){
                count1++
            }else{
                break
            }
        }
            count=count>count1 ?count :count1
        }
    }
    return count
    
};
console.log(ArrayNumContinue([1,0,1,1,0,1]),"dggjkhugyut")

function SumNubers(data){
    let Array=[1]
    let sum=1
    for (let index = 0; index < data; index++) {
      if(sum>=data){
        break
      }else{
        Array.push(sum+sum)
        sum+=sum
      }
    }
    return Array
}
console.log(SumNubers(56),"dddddddghjgjh")

function StringUpp(data){
let data1=data.toUpperCase()
console.log(data1,"76897000000",data)
}
console.log(StringUpp("USAhghg"))

function StrRev(data){
let data1=data.split(' ')
for (let index = 0; index < data1.length; index++) {
   data1[index]=data1[index].split('').reverse().join('')
}
return data1.join(' ')
}
console.log(StrRev("Let's take LeetCode contest"),"klljj;")

function StrCompare(data,data1){
let data2=data.split('')
let data3=data1.split('')
console.log(data2,"kljjkj",data3)
if(data2.every((datas1)=>data3.includes(datas1))){
    return true
}else{
    return false
}}
console.log(StrCompare( "ab","eidbaooo"))

function ArrayJump(data){
    let maxReach = 0;
    
    for (let i = 0; i < data.length; i++) {
        console.log(maxReach,"maxReachmaxReach")
        if (i > maxReach) return false; 
        maxReach = Math.max(maxReach, i + data[i]);
        if (maxReach == data.length - 1) return true;
    }
    
    return false;

}
console.log(ArrayJump([2,3,1,1,4]),"hghjg089834")

    return(
        <>
        <h6>Leedcode problems are solved in this file,Open and see the problems which i solved</h6>
        </>
    )
}