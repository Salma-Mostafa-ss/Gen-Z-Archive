window.addEventListener("DOMContentLoaded", function(){
    const form = document.getElementById("registerForm");
    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmError = document.getElementById("confirmError");
    const statusEl = document.getElementById("registerStatus");

    function getUsers(){
        try{
            return JSON.parse(localStorage.getItem("users")) || [];
        }
        catch(e){
            return [];
        }
    }
    function validateName(){
        const val = nameInput.value.trim();
        if (val.length < 2){
            nameError.textContent = "Invalid Name";
            return false;
        }
        nameError.textContent = "";
        return true;
    }
    function validateEmail(){
        const val = emailInput.value.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailPattern.test(val)){
            emailError.textContent = "Please Enter your password";
            return false;
        }

        const users = getUsers();
        const exists = users.some(function(u) {
            return u.email.toLowerCase() === val.toLowerCase();
        });
        if(exists){
            emailError.textContent ="This email is already registered.";
            return false;
        }

        emailError.textContent = "";
        return true;
    }
    function validatePassword(){
        const val = passwordInput.value;
        if(val.length < 6){
            passwordError.textContent ="The password must be at least 6 characters or numbers long.";
            return false;
        }
        passwordError.textContent = "";
        return true;
    }
    function validateConfirm(){
        if (confirmInput.value !== passwordInput.value || confirmInput.value === ""){
            confirmError.textContent = "The passwords do not match.";
            return false;
        }
        confirmError.textContent = "";
        return true;
    }

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    passwordInput.addEventListener("input", function() {
        validatePassword();
        if (confirmInput.value !== ""){
            validateConfirm();
        }
    });
    confirmInput.addEventListener("input", validateConfirm);

    form.addEventListener("submit", function (e){
        e.preventDefault();
        statusEl.textContent = "";

        const isNameOk = validateName();
        const isEmailOk = validateEmail();
        const isPassOk = validatePassword();
        const isConfirmOk = validateConfirm();

        if(!isNameOk || !isEmailOk || !isPassOk || !isConfirmOk){
            return;
        }

        const users = getUsers();
        const newUser = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim().toLowerCase(),
            password: passwordInput.value
        };

        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        statusEl.style.color = "#86EFAC";
        statusEl.textContent = "Account created successfully!";

        setTimeout(function (e) {
            window.location.href = "login.html";
        }, 900);
    });
});