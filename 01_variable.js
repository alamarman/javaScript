const accountId=144553;
let accountEmail="arman@gmail.com";
var accountPassword="12345";
accountCity="jaipur";
let accountstate;


//accountId=2 not allowed
console.table([accountId,accountEmail,accountPassword,accountCity,accountstate])

const no= new Number(22);
console.log(typeof no)

const nums=[1,2,3,4,5,14];
let singleSum=0 ;
let doubleSum=0;
for(let i=0; i<nums.length;i++){
 
      if(nums[i]<10){
        console.log(nums[i])
        singleSum=singleSum+nums[i];
      }else{
        doubleSum=doubleSum+nums[i];
      }

}

if(singleSum>doubleSum){
    console.log('true');

}else{
    console.log('false')
}
let str='hello';
let reverse="";
let Length =str.length;

let j=Length-1;

while(j>=0){
  reverse=reverse+str[j];
  j--;
}
console.log(reverse)