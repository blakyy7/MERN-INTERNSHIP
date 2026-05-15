//if else statement
let age = 21;
if (age >= 18) {
    console.log("Eligible for voting");
} else {
    console.log("Not eligible for voting");
}
//switch statement
let month = "jan";

switch (month) {
    case "jan":
        console.log("January month is here");
        break;
    case "feb":
        console.log("February month is here");
        break;
    case "mar":
        console.log("March month is here");
        break;
    default:
        console.log("Invalid month");
}

//for statement
// var sum=0;
// for(let i=1;i<=5;i++){
//     sum+=i;
// }console.log(sum);

//while statement
// var sum = 0;
// let i = 1;
// while (i <= 5){
//     sum += i;i++;
// }console.log(sum);

//dowhile statement
var sum = 0;
let i = 1;
do {
    sum += i;
    i++;
} while (i<=5);
console.log(sum);