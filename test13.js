// Expression Function
// 1. Named Function Expression
let aa = function showHi() {
    console.log("Hi...");
}

const bb = function showHay() {
    console.log("Hay...");
}

// 2. Anonymous Function Expression
let cc = function () {
    console.log("Wow...");
}

let dd = function () {
    console.log("Woo...");
}

// การใช้งานฟังก์ชันที่เกินในตัวแปร จะต้องใช้งานผ่านตัวแปร
// โดยการเขียนเหมือนกันการเรียกใช้ฟังก์ชัน

aa();
bb();
cc('butsob');
console.log(dd());
dd = 555;
console.log(dd);
