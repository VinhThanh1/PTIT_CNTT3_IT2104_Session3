let str: string = "2"; 
let num: number = 2; 
let strAsNumber: number = parseInt(str);

console.log(strAsNumber== num); // true
// Toán tử == chuyển đổi kiểu dữ liệu trước khi so sánh. 
// Chuỗi "2" được chuyển thành số 2, nên 2 == 2 trả về true.

console.log(strAsNumber === num); // false
// Giải thích: Toán tử === không chuyển đổi kiểu dữ liệu. 
// Vì str là string và num là number, kiểu khác nhau nên trả về false.
