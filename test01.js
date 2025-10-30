// คำสั่ง สำหรับ dev การ debug ค่า ใดๆออกมา
// str
console.log("Hello World");
console.log("ทดสอบภาษาไทย");
console.log(`ccc....... ${true}`);
// number
console.log(123);
console.log(3.14);
console.log(10 + 20);
// int + str
console.log("10+20 =", 10 + 20);
console.log("10+20 =", 10 + 20, "ทดสอบภาษาไทย");
// boolean
console.log(true);
console.log(false);
// null
console.log(null);
// array = กล้ามปู {}
console.log([10, 20, 30]);
console.log(["ทดสอบภาษาไทย", 123, true, null], { 
    name: "AAA",
    age: 20 
}, null);
// object มีหลายๆข้อมูล เป็น Odject
console.log({
  name: "AAAA",
  age: 20,
  food: ["ข้าวผัด", "ส้มตำ", "ต้มยำกุ้ง"],
  isMarried: false,
  add: {
    no: 123,
    city: "กรุงเทพ",
  },
});
console.log({ 
    name: "สมชาย", 
    age: 30, 
    add: { 
        no: 123, 
        city: "กรุงเทพ" 
    } 
});
// undefined
let x;
console.log(x);