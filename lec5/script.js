// function myFunction() {
//     console.log("umer acha developer hay !");
// }
// myFunction();
// myFunction();
// function myFuction(msg){
//     console.log(msg);

// }
// myFuction('i am umer');
// function sum(x, y) {
//     console.log(x + y);

// }
// sum(10, 20)
// function sum( x , y ){
//     s = x+y;
//     return s;

// }
// let val = sum(10,20);
// console.log(val);
// arrow function
// const arrowSum = (x, y) => {
//     console.log(x + y);
// }
// arrowSum(11, 20);
// function countvowels(str) {
//     let count = 0;
//     for (const char of str) {
//         if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') { count++ };
//     };
// return count;
// }
// console.log(countvowels('umetrtgduuuuuer'));
// methods loops in arrays 
// let arr = [1,2,3];
// arr.forEach(function printval(umer){
//     console.log(umer);

// })
// Dono ka kaam bilkul ek hi hai
// arr.forEach((val) => {
//     console.log(val);
// });
// arr.forEach(function square(val){
//     console.log(val*val)}
// )
// let square = (val)=>{  console.log(val*val)}
// arr.forEach(square);
// let multiplyby3 = (val)=>{  console.log(val*3)}
// arr.map(multiplyby3);
// let arr = [1,2,3];
// arr.filter(function filtered(val){
//  return val % 2 == 0 ;
// })
// console.log(arr);
// let arr = [1,2,9,98,3];
// const output = arr.reduce((prev, curr) =>{
//     // return res + curr;
//     return prev > curr ? prev : curr;
// });
// console.log(output);
// practice
let n = prompt('enter a number');
let  arr = [];
for (let i = 1; i <=  n; i++){
    arr[i-1] = i ;
}
console.log(arr);
let multiple = arr.reduce((res , curr)=>{
    return res * curr;
})
console.log(multiple);