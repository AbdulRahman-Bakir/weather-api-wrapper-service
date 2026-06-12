const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const submitBtn = document.querySelector("button");

function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValid = emailPattern.test(email);
  emailError.style.display = emailValid ? "none" : "block";
  if (!emailValid) emailError.textContent = "Enter a valid email";
  return emailValid;
}

function isValidPassword(password) {
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  const valid = passwordPattern.test(password);
  passwordError.style.display = valid ? "none" : "block";
  if (!valid)
    passwordError.textContent =
      "Password must be: 8+ chars, 1 uppercase, 1 lowercase, 1 number";
  return valid;
}

function isValidUsername(username) {
  const valid = username.trim() !== "";
  nameError.style.display = valid ? "none" : "block";
  if (!valid) nameError.textContent = "Username cannot be empty";
  return valid;
}

function matchPassword(confirmPassword, password) {
  const valid = confirmPassword === password;
  confirmPasswordError.style.display = valid ? "none" : "block";
  if (!valid) confirmPasswordError.textContent = "Passwords did not match";
  return valid;
}

function validateForm() {
  nameError.style.display = "none";
  emailError.style.display = "none";
  passwordError.style.display = "none";
  confirmPasswordError.style.display = "none";
  let emailValid = isValidEmail(emailInput.value);
  let passwordValid = isValidPassword(passwordInput.value);
  let usernameValid = isValidUsername(usernameInput.value);
  let confirmPasswordValid = matchPassword(
    confirmPasswordInput.value,
    passwordInput.value
  );

  submitBtn.disabled = !(
    emailValid &&
    passwordValid &&
    usernameValid &&
    confirmPasswordValid
  );
}

emailInput.addEventListener("blur", validateForm);
passwordInput.addEventListener("blur", validateForm);
usernameInput.addEventListener("blur", validateForm);
confirmPasswordInput.addEventListener("blur", validateForm);

document.querySelector("button").addEventListener("click", function (e) {
  if (submitBtn.disabled) {
    e.preventDefault();
  } else {
    const jsonData = {
      username: usernameInput.value,
      email: emailInput.value,
      password: passwordInput.value,
      confirmPassword: confirmPasswordInput.value,
    };
    fetch("/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jsonData),
      credentials: "include", // include cookies for session
    })
      .then(async (response) => {
        const data = await response.json(); // parse JSON response

        if (!response.ok) {
          // handle error with proper message
          throw new Error(data.error || "Something went wrong");
        }

        // success -> redirect
        window.location.href = "/auth/login_page";
      })
      .catch((error) => {
        console.error("Signup error:", error.message);
        alert(error.message); // or display it in the UI instead of alert
      });
  }
});
