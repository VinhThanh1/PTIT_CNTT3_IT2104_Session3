function toNumber(value) {
    if (typeof value === "number")
        return value;
    var num = Number(value);
    return isNaN(num) ? null : num;
}
function add(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    return numA + numB;
}
function subtract(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    return numA - numB;
}
function multiply(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    return numA * numB;
}
function divide(a, b) {
    var numA = toNumber(a);
    var numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    if (numB === 0) {
        return "Division by zero";
    }
    return numA / numB;
}
console.log(add("10", 5));
console.log(subtract("20", "4"));
console.log(multiply(3, "7"));
console.log(divide("30", 5));
console.log(add("abc", 5));
console.log(divide(10, 0));
