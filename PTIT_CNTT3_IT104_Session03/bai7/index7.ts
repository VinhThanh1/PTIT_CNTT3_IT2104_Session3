function rdc(s: string): string {
    let result = "";
    for (let i = 0; i < s.length; i++) {
        const char = s[i]!;
        if (!result.includes(char)) {
            result += char;
        }
    }
    return result;
}

// Ví dụ sử dụng
let text1: string = "banana";
let text2: string = "hello world";

console.log(rdc(text1)); 
console.log(rdc(text2));
