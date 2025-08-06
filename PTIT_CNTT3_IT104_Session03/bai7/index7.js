function rdc(s) {
    var result = "";
    for (var i = 0; i < s.length; i++) {
        var char = s[i];
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result;
}
// Ví dụ sử dụng
var text1 = "banana";
var text2 = "hello world";
console.log(rdc(text1));
console.log(rdc(text2));
