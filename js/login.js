window.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("loginForm");
  const emailInput = document.getElementById("loginEmail");
  const passwordInput = document.getElementById("loginPassword");

  const emailError = document.getElementById("loginEmailError");
  const passwordError = document.getElementById("loginPasswordError");
  const statusEl = document.getElementById("loginStatus");

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem("users")) || [];
    } catch (e) {
      return [];
    }
  }

  function validateEmailInput() {
    const val = emailInput.value.trim();
    if (!val) {
      emailError.textContent = "Please enter your email";
      return false;
    }
    emailError.textContent = "";
    return true;
  }

  function validatePasswordInput() {
    const val = passwordInput.value;
    if (!val) {
      passwordError.textContent = "Please enter your password";
      return false;
    }
    passwordError.textContent = "";
    return true;
  }

  emailInput.addEventListener("input", function () {
    statusEl.textContent = "";
    validateEmailInput();
  });

  passwordInput.addEventListener("input", function () {
    statusEl.textContent = "";
    validatePasswordInput();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.textContent = "";

    const isEmailValid = validateEmailInput();
    const isPasswordValid = validatePasswordInput();
    if (!isEmailValid || !isPasswordValid) return;

    const emailVal = emailInput.value.trim().toLowerCase();
    const passwordVal = passwordInput.value;
    const users = getUsers();

    const matchedUser = users.find(function (u) {
      return u.email.toLowerCase() === emailVal && u.password === passwordVal;
    });

    if (!matchedUser) {
      statusEl.style.color = "#fda4af";
      statusEl.textContent = "Invalid email or password. Please try again.";
      return;
    }

    const sessionUser = {
      name: matchedUser.name,
      email: matchedUser.email,
      loggedInAt: new Date().toISOString()
    };

    localStorage.setItem("currentUser", JSON.stringify(sessionUser));

    statusEl.style.color = "#86efac";
    statusEl.textContent = "Logged in successfully! Redirecting...";

    setTimeout(function () {
      window.location.href = "profile.html";
    }, 800);
  });
});