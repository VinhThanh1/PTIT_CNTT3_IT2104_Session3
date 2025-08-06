function capital(str: string): string {
    if (str.length === 0) {
        return str;
    }

    return str[0]?.toUpperCase() +str.slice(1).toLowerCase();
}

let firstName: string = "john";
let lastName: string = "doe";

firstName = capital(firstName);
lastName = capital(lastName);

let fullName: string = firstName + " " + lastName;

console.log("Full Name:", fullName);
