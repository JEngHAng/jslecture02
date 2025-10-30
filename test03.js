// operaters: 

//Arithmetic + - * / **

//increment บวกตัวเองทีละ1 ++ ,Decrement -- ลดตัวเองทีละ1

//Comparison > < >= <= === != ไม่คำนึงถึนิดข้อมูล
// == !== คำนึงถึงชนิดข้อมูลด
console.log(10 == "10"); //true
console.log(10 === "10"); //false
console.log("------------------------------------");

//Logical &&(and) ||(or) !(not)

//Nullish Coalescing Operator ??
// ดูว่าหน้าเครื่องหมาย ?? มีค่า null หรือ undefined ไหม
let x = null;
let y = 20;
let z; //undefined
console.log(x ?? 'Hello');
console.log(y ?? 'Hi');
console.log(z ?? 'Woo');
console.log("------------------------------------");

//Ternary Operator ? :
// condition ? True : False
console.log(10 < 20 ? 'True' : 'False');
console.log(100 < 200 ? 'Wow' : 200 < 300 ? 'Hi' : 'Bye');

// Assignment Operatior= += -= *= /=