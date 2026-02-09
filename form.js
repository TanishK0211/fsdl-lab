function validateEmail() {
    let email = document.getElementById("email").value;
    let error = document.getElementById("emailError");
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!pattern.test(email)) {
        error.innerText = "Enter a valid email ID";
        return false;
    } else {
        error.innerText = "";
        return true;
    }
}

function validatePhone() {
    let phone = document.getElementById("phone").value;
    let error = document.getElementById("phoneError");
    let pattern = /^[6-9]\d{9}$/;

    if (!pattern.test(phone)) {
        error.innerText = "Enter valid 10-digit Indian phone number";
        return false;
    } else {
        error.innerText = "";
        return true;
    }
}

function validateUsername() {
    let username = document.getElementById("username").value;
    let error = document.getElementById("usernameError");

    if (username.length < 4) {
        error.innerText = "Username must be at least 4 characters";
        return false;
    } else {
        error.innerText = "";
        return true;
    }
}

function validatePassword() {
    let password = document.getElementById("password").value;
    let error = document.getElementById("passwordError");
    let pattern = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!pattern.test(password)) {
        error.innerText =
            "Password must contain uppercase, lowercase, number & special character";
        return false;
    } else {
        error.innerText = "";
        return true;
    }
}

function validateConfirmPassword() {
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;
    let error = document.getElementById("confirmError");

    if (password !== confirm) {
        error.innerText = "Passwords do not match";
        return false;
    } else {
        error.innerText = "";
        return true;
    }
}

// Final check on form submission
document.getElementById("signupForm").addEventListener("submit", function (e) {
    if (
        !validateEmail() ||
        !validatePhone() ||
        !validateUsername() ||
        !validatePassword() ||
        !validateConfirmPassword()
    ) {
        e.preventDefault();
    } else {
        alert("Registration Successful!");
    }
});
