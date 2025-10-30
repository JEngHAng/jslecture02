// variable ตัวแปร
var data1 = 111; //เลี่ยงได้เลี่ยง เปลี่ยนค่าได้ เป็นGlobal
let data2 = 222; //แนะนำ เปลี่ยนค่าได้ เป็นLocal ใช้ได้เฉพราะในBlock{}
const data3 = 333; //ค่าคงที่ เปลี่ยนค่าไม่ได้ เป็นLocal

console.log(data1);
console.log(data2);
console.log(data3);

console.log("--------------------------------");

{
  var data4 = 444; //เลี่ยงได้เลี่ยง เปลี่ยนค่าได้ เป็นGlobal
  let data5 = 555; //แนะนำ เปลี่ยนค่าได้ เป็นLocal
  const data6 = 666; //ค่าคงที่ เปลี่ยนค่าไม่ได้ เป็นLocal
  console.log(data1);
  console.log(data2);
  console.log(data3);
  console.log(data4);
  console.log(data5);
  console.log(data6);
}

console.log("--------------------------------");
console.log(data1);
console.log(data2);
console.log(data3);
console.log(data4);
//   console.log(data5); Error
//   console.log(data6); Error


/*
Mutiline Comment
Mutiline Comment
Mutiline Comment
Mutiline Comment
*/