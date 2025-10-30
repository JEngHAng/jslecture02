// 3. no parameters, has return 
// ทำได้แแต่ไม่ควรทำ
funcE();

function funcE() {
    console.log("Wow....");
    return 100;
}

function funcF() {
    let x = 100
    return x*2;
}

funcE();
funcF();

console.log(funcE());
let xx = funcF();
console.log(xx);