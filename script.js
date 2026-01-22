const form = document.getElementById("regForm");
const submitBtn = document.getElementById("submitBtn");
const successMsg = document.getElementById("successMsg");

// Input fields
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");

// Error fields
const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const genderError = document.getElementById("genderError");
const passwordError = document.getElementById("passwordError");
const termsError = document.getElementById("termsError");
const strength = document.getElementById("strength");

// Country-State-City Data
const data = {
  India: {
    UP: ["Delhi", "Noida", "Ghaziabad"],
    MH: ["Mumbai", "Pune"]
  },
  USA: {
    CA: ["Los Angeles", "San Francisco"],
    NY: ["New York"]
  }
};

const country = document.getElementById("country");
const state = document.getElementById("state");
const city = document.getElementById("city");

// Populate States
country.addEventListener("change", () => {
  state.innerHTML = `<option value="">Select State</option>`;
  city.innerHTML = `<option value="">Select City</option>`;

  if (country.value) {
    Object.keys(data[country.value]).forEach(s => {
      state.innerHTML += `<option value="${s}">${s}</option>`;
    });
  }
  validateForm();
});

// Populate Cities
state.addEventListener("change", () => {
  city.innerHTML = `<option value="">Select City</option>`;

  if (state.value) {
    data[country.value][state.value].forEach(c => {
      city.innerHTML += `<option value="${c}">${c}</option>`;
    });
  }
  validateForm();
});

// Disposable email domains
const disposableDomains = ["tempmail.com", "fakeemail.com", "mailinator.com"];

// Password Strength Checker
function checkStrength(pass) {
  if (pass.length < 6) return "Weak";
  if (/[A-Z]/.test(pass) && /[0-9]/.test(pass) && /[^A-Za-z0-9]/.test(pass)) return "Strong";
  return "Medium";
}

password.addEventListener("input", () => {
  const s = checkStrength(password.value);
  strength.innerText = "Strength: " + s;
  strength.style.color = s === "Strong" ? "green" : s === "Medium" ? "orange" : "red";
  validateForm();
});

// Validation Functions
function validateName(input, errorEl, fieldName) {
  if (input.value.trim() === "") {
    errorEl.innerText = fieldName + " is required";
    input.classList.add("invalid");
    return false;
  }
  errorEl.innerText = "";
  input.classList.remove("invalid");
  return true;
}

function validateEmail() {
  const value = email.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value) {
    emailError.innerText = "Email is required";
    email.classList.add("invalid");
    return false;
  }

  const domain = value.split("@")[1];
  if (!regex.test(value) || disposableDomains.includes(domain)) {
    emailError.innerText = "Invalid or disposable email";
    email.classList.add("invalid");
    return false;
  }

  emailError.innerText = "";
  email.classList.remove("invalid");
  return true;
}

function validatePhone() {
  const value = phone.value.trim();
  const regex = /^\+?[0-9]{10,14}$/;

  if (!value) {
    phoneError.innerText = "Phone number is required";
    phone.classList.add("invalid");
    return false;
  }

  if (!regex.test(value)) {
    phoneError.innerText = "Invalid phone number";
    phone.classList.add("invalid");
    return false;
  }

  phoneError.innerText = "";
  phone.classList.remove("invalid");
  return true;
}

function validateGender() {
  const genders = document.querySelectorAll('input[name="gender"]');
  let checked = false;
  genders.forEach(g => {
    if (g.checked) checked = true;
  });

  if (!checked) {
    genderError.innerText = "Please select gender";
    return false;
  }

  genderError.innerText = "";
  return true;
}

function validatePassword() {
  if (password.value.length < 6) {
    passwordError.innerText = "Password must be at least 6 characters";
    password.classList.add("invalid");
    return false;
  }

  if (password.value !== confirmPassword.value) {
    passwordError.innerText = "Passwords do not match";
    confirmPassword.classList.add("invalid");
    return false;
  }

  passwordError.innerText = "";
  password.classList.remove("invalid");
  confirmPassword.classList.remove("invalid");
  return true;
}

function validateTerms() {
  if (!terms.checked) {
    termsError.innerText = "You must accept terms & conditions";
    return false;
  }
  termsError.innerText = "";
  return true;
}

// Main Form Validation
function validateForm() {
  const valid =
    validateName(firstName, firstNameError, "First Name") &&
    validateName(lastName, lastNameError, "Last Name") &&
    validateEmail() &&
    validatePhone() &&
    validateGender() &&
    validatePassword() &&
    validateTerms();

  submitBtn.disabled = !valid;
  return valid; // ✅ important
}

// Add Event Listeners
[firstName, lastName, email, phone, confirmPassword, terms].forEach(el => {
  el.addEventListener("input", validateForm);
});

document.querySelectorAll('input[name="gender"]').forEach(g => {
  g.addEventListener("change", validateForm);
});

// Submit Form
form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (!validateForm()) return;

  // Success message on page
  successMsg.innerText = "✅ Registration Successful! Your profile has been submitted successfully.";
  successMsg.style.color = "green";

  // Alert popup
  alert("✅ Registration Successful!\nYour profile has been submitted successfully.");

  // Reset form
  form.reset();
  submitBtn.disabled = true;
  strength.innerText = "";
});
