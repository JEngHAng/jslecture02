// for-of กับ Array
let arr = [10, 20, 30, 40, 50];

// การใช้งาน Array ในการเข้าถึงแต่ละข้อมูล

console.log(arr[1]);
console.log(arr[4]);
console.log(arr);
arr[3] = 444; // เปลี่ยนค่า
console.log(arr);

console.log('--------------------------------');

// การใช้งานเข้าถึงทุกข้อมูลใน Array -> for-of

for (let yyy of arr) {
    console.log(yyy * 10);
}