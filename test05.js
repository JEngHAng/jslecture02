// for-in กับ Object
let obj = {
    name: "John",
    age: 30,
    city: [ "New York", "Bangkok" ],
    Food: {
        favorite: "Pizza",
        dislike: "Sushi",
    }
};

// การใช้งาน Odject
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log(obj.Food);
console.log(obj.Food.favorite);
obj.name = "Doe"; // เปลี่ยนค่า
obj.age = 40; // เปลี่ยนค่า
obj.city[0] = "Los Angeles"; // เปลี่ยนค่า
obj.city[1] = "Chiang Mai"; // เปลี่ยนค่า

console.log(obj.name);
console.log(obj.age);
console.log(obj.city);
console.log(obj.city[0]);
console.log(obj.city[1]);
console.log(obj.Food);
console.log('--------------------------------');


// for-in

// การเข้าถึงทุกข้อมูลใน Object -> for-in
for (let xxx in obj) {
    console.log(xxx)
    console.log(obj[xxx]);
}