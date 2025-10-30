// Call back Function
// การส่งค่าฟังก์ชันไปเป็น  Argument ให้กับ Parameter ของฟังก์ชัน แล้วไปเรียกใช้ในฟังก์ชันที่ส่งไปให้

function funcA(a, b) {
  console.log(a);
  console.log(b);
}
funcA(10, 20);
// -------------------------------------------------------

function funcB(x, y) {}
// -------------------------------------------------------

function funcC() {
  console.log("Hello....");
}

funcB(555, function () {
  console.log("Wow");
});

funcB(999, function () {
  console.log("Hi");
});

funcB(111, funcC)