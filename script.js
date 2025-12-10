const nameInput = document.getElementById("name");
const nameError = document.getElementById("nameError");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("emailError");
const passInput = document.getElementById("passwordInput");
const confirmInput = document.getElementById("confirmPassword");
const confirmError = document.getElementById("confirmError");
const bar = document.getElementById("strengthBar");
const msg = document.getElementById("message");
const finalMessage = document.getElementById("finalMessage");

// Verifica se as senhas combinam
confirmInput.addEventListener("input", () => {
  if (!confirmInput.value) {
    confirmError.textContent = "";
    return;
  }
  if (passInput.value !== confirmInput.value) {
    confirmError.textContent = "Passwords do not match";
    confirmError.style.color = "#ff4f88";
  } else {
    confirmError.textContent = "Passwords match!";
    confirmError.style.color = "#00ff88";
  }
});

// Barra de força da senha
passInput.addEventListener("input", () => {
  const pwd = passInput.value;
  let score = 0;

  if (pwd.length > 5) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^a-zA-Z0-9]/.test(pwd)) score++;

  bar.style.width = (score * 25) + "%";

  if (score === 0) {
    bar.style.background = "#822"; msg.textContent = "Very Weak";
  } else if (score === 1) {
    bar.style.background = "#d33"; msg.textContent = "Weak";
  } else if (score === 2) {
    bar.style.background = "#d88000"; msg.textContent = "Medium";
  } else if (score === 3) {
    bar.style.background = "#7744ff"; msg.textContent = "Strong";
  } else {
    bar.style.background = "#00c46b"; msg.textContent = "Very Strong";
  }
});

// Valida nome, e-mail e confirmação
function validateName() {
  if (nameInput.value.trim().length < 3) {
    nameError.textContent = "Name too short"; return false;
  }
  nameError.textContent = ""; return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) { emailError.textContent = "Enter e-mail"; return false; }
  if (!value.includes("@")) { emailError.textContent = "Must contain @"; return false; }
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(value)) { emailError.textContent = "Invalid e-mail"; return false; }
  emailError.textContent = ""; return true;
}

function validateConfirm() {
  if (passInput.value !== confirmInput.value) {
    confirmError.textContent = "Passwords do not match"; return false;
  }
  confirmError.textContent = ""; return true;
}

// Botão enviar
document.getElementById("submitBtn").addEventListener("click", () => {
  const okName = validateName();
  const okEmail = validateEmail();
  const okConfirm = validateConfirm();

  if (okName && okEmail && okConfirm) {
    finalMessage.textContent = "Account created!";
    finalMessage.style.color = "#00ff88";
  } else {
    finalMessage.textContent = "Fix the errors above!";
    finalMessage.style.color = "#ff4f88";
  }
});
