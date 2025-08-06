function toNumber(value: number | string): number | null {
    if (typeof value === "number") return value;
    const num = Number(value);
    return isNaN(num) ? null : num;
}

function add(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    return numA + numB;
}

function subtract(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    return numA - numB;
}

function multiply(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
    if (numA === null || numB === null) {
        return "Invalid input";
    }
    return numA * numB;
}

function divide(a: number | string, b: number | string): number | string {
    const numA = toNumber(a);
    const numB = toNumber(b);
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
console.log(add("abc", 5));         // Invalid input
console.log(divide(10, 0));        

