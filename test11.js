// 4. have parameters, has return
function funcG(a, b, c) {
    let result = a * b * c;
    return result/ 3;
}

function funcH(fname, lanem) {
    return `${fname} ${lanem}`;
}

console.log(funcG(10, 20, 30));
console.log(funcH("John", "Doe"));

let fullName = funcH("Jane", "Smith");
console.log(fullName);