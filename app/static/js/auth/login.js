const emailError = document.querySelector(".emailError");
const passwordError = document.querySelector(".passwordError");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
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
  if (!valid) passwordError.textContent = "Password must be: 8+ chars, 1 uppercase, 1 lowercase, 1 number";
  return valid;
}

function validateForm() {
  emailError.style.display = "none";
  passwordError.style.display = "none";
  let emailValid = isValidEmail(emailInput.value);
  let passwordValid = isValidPassword(passwordInput.value);

  submitBtn.disabled = !(emailValid && passwordValid);
}

emailInput.addEventListener("blur", validateForm);
passwordInput.addEventListener("blur", validateForm);

document.querySelector("button").addEventListener("click", function (e) {
  if (submitBtn.disabled) {
    e.preventDefault();
  } else {
    const jsonData = {
      email: emailInput.value,
      password: passwordInput.value,
    };
    fetch("/auth/login", {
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
        window.location.href = "/weather/dashboard";
      })
      .catch((error) => {
        console.error("Login error:", error.message);
        alert(error.message); // or display it in the UI instead of alert
      });
  }
});
