let str = "puru@12";     
let numbers = "0123456789";
let specials = "!@#$%^&*";

let hasNumber = false;
let hasSpecial = false;

for (const ch of str) {
    if (numbers.includes(ch)){
        hasNumber = true;
    }
    if (specials.includes(ch)){ 
        hasSpecial = true;
    }
}

if (str.length < 8) {
    console.log("Weak Password: must be at least 8 characters");
} 
else if (hasNumber && hasSpecial) {
    console.log("Strong Password");
} 
else if (hasNumber || hasSpecial) {
    console.log("Medium Password");
} 
else {
    console.log("Weak Password");
}
