console.log("javaScript Connected");
const passwordBox = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const lengthInput= document.getElementById("length");


generateBtn.addEventListener("click", () => {

    let chars = "abcdefghijklmnopqrstuvwxyz";

    if (
     !uppercase.checked &&
      !numbers.checked &&
       !symbols.checked
     ) {
     alert("Please select at least one option.");
    return;
}

if (uppercase.checked) {
    chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
}

if (numbers.checked) {
    chars += "0123456789";
}

if (symbols.checked) {
    chars += "!@#$%^&*";
}

    let password = "";

    const passwordLength = lengthInput.value;
    for(let i = 0; i < passwordLength; i++){
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }

    passwordBox.value = password;
});

const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(passwordBox.value);

    alert("Password Copied!");
});
