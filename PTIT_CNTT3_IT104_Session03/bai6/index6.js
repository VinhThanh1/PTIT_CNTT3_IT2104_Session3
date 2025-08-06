var num1 = 20;
var num2 = 5;
var num3; // Dùng để lưu kết quả các phép tính
var num4 = "10";
var num5 = true;
// Thực hiện phép cộng
num3 = num1 + num2;
console.log("C\u1ED9ng: ".concat(num1, " + ").concat(num2, " = ").concat(num3));
// Thực hiện phép trừ
num3 = num1 - num2;
console.log("Tr\u1EEB: ".concat(num1, " - ").concat(num2, " = ").concat(num3));
// Thực hiện phép nhân
num3 = num1 * num2;
console.log("Nh\u00E2n: ".concat(num1, " * ").concat(num2, " = ").concat(num3));
// Thực hiện phép chia
num3 = num1 / num2;
console.log("Chia: ".concat(num1, " / ").concat(num2, " = ").concat(num3));
// Phép cộng giữa string và boolean
var result = num4 + num5;
console.log("K\u1EBFt qu\u1EA3 c\u1EE7a ".concat(num4, " + ").concat(num5, " l\u00E0: ").concat(result));
// khi cộng 1 chuỗi với 1 kiểu khác thì sẽ tự động ép kiểu giá trị khác thành chuỗi (chỉ toán tử + mới có hành vi ép kiểu chuỗi)
