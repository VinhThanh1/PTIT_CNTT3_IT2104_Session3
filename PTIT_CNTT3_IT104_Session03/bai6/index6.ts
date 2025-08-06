let num1: number = 20;
let num2: number = 5;
let num3: number; 

let num4: string = "10";
let num5: boolean = true;

num3 = num1 + num2;
console.log(`Cộng: ${num1} + ${num2} = ${num3}`);

num3 = num1 - num2;
console.log(`Trừ: ${num1} - ${num2} = ${num3}`);

num3 = num1 * num2;
console.log(`Nhân: ${num1} * ${num2} = ${num3}`);

num3 = num1 / num2;
console.log(`Chia: ${num1} / ${num2} = ${num3}`);

let result = num4 + num5;
console.log(`Kết quả của ${num4} + ${num5} là: ${result}`);
// khi cộng 1 chuỗi với 1 kiểu khác thì sẽ tự động ép kiểu giá trị khác thành chuỗi (chỉ toán tử + mới có hành vi ép kiểu chuỗi)