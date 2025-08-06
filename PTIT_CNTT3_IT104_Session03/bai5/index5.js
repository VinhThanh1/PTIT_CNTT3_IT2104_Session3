function capital(str) {
    var _a;
    if (str.length === 0) {
        return str;
    }
    return ((_a = str[0]) === null || _a === void 0 ? void 0 : _a.toUpperCase()) + str.slice(1).toLowerCase();
}
var firstName = "john";
var lastName = "doe";
firstName = capital(firstName);
lastName = capital(lastName);
var fullName = firstName + " " + lastName;
console.log("Full Name:", fullName);
