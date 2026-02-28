const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const passwordField = document.getElementById("password");

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
});

function generatePassword() {
    const length = lengthSlider.value;
    const hasUpper = document.getElementById("uppercase").checked;
    const hasLower = document.getElementById("lowercase").checked;
    const hasNumber = document.getElementById("numbers").checked;
    const hasSymbol = document.getElementById("symbols").checked;

    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+";

    let allowedChars = "";
    if (hasUpper) allowedChars += upperChars;
    if (hasLower) allowedChars += lowerChars;
    if (hasNumber) allowedChars += numberChars;
    if (hasSymbol) allowedChars += symbolChars;

    if (allowedChars === "") {
        alert("Please select at least one option!");
        return;
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        password += allowedChars.charAt(
            Math.floor(Math.random() * allowedChars.length)
        );
    }

    passwordField.value = password;
    checkStrength(password);
}

function checkStrength(password) {
    const strengthText = document.getElementById("strengthText");
    const indicator = document.getElementById("strengthIndicator");

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) {
        strengthText.textContent = "Weak";
        indicator.style.width = "33%";
        indicator.style.background = "red";
    } else if (score === 2 || score === 3) {
        strengthText.textContent = "Medium";
        indicator.style.width = "66%";
        indicator.style.background = "orange";
    } else {
        strengthText.textContent = "Strong";
        indicator.style.width = "100%";
        indicator.style.background = "green";
    }
}

function copyPassword() {
    passwordField.select();
    document.execCommand("copy");
    alert("Password Copied!");
}