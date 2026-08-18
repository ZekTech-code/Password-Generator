const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copy-btn");
const lengthSlider = document.getElementById("length");
const lengthDisplay = document.getElementById("length-value");
const lengthVal = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numberCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generate-btn");
const strengthText = document.querySelector(".strength-container p");
const strengthLabel = document.getElementById("strength-label");
const Bar = document.querySelector(".strength-bar");

const uppercaseLetter = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetter = "abcdefghijklmnopqrstuvwxyz";
const numbersCharacters = "0123456789";
const symbolsCharacters = "!@#$%^&*()-_=+{}[]|;:,.<>?/";

lengthSlider.addEventListener("input", () => {
  lengthDisplay.textContent = lengthSlider.value;
});

copyBtn.addEventListener("click", () => {
  const password = passwordInput.value.trim();

  if (password === "") {
    showAlert("Generate a password first");
    return;
  }

  navigator.clipboard.writeText(password);

  showAlert("Password Copied!");

  copyBtn.innerHTML = '<i class="fa-solid fa-check"></i>';

  setTimeout(() => {
    copyBtn.innerHTML = '<i class="fa-regular fa-copy"></i>';
  }, 2000);
});

generateBtn.addEventListener("click", makePassword);

function makePassword() {
  const length = Number(lengthSlider.value);
  const includeUppercase = uppercaseCheckbox.checked;
  const includeLowercase = lowercaseCheckbox.checked;
  const includeNumber = numberCheckbox.checked;
  const includeSymbols = symbolsCheckbox.checked;

  if (
    !includeUppercase &&
    !includeLowercase &&
    !includeNumber &&
    !includeSymbols
  ) {
    showAlert("Please select at least one character type");
    return;
  }

  function showAlert(message) {
    const alertBox = document.getElementById("alert-box");

    alertBox.textContent = message;
    alertBox.classList.add("show");

    setTimeout(() => {
      alertBox.classList.remove("show");
    }, 3000);
  }

  const newPassword = createRandomPassword(
    length,
    includeUppercase,
    includeLowercase,
    includeNumber,
    includeSymbols,
  );
  passwordInput.value = newPassword;
  updateStrengthMeter(newPassword);
}
function updateStrengthMeter(password) {
  const passwordLength = password.length;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumbers = /[0-9]/.test(password);
  const hasSymbols = /!@#$%^&*()-_=+{}[]|;:,.<>?/.test(password);

  let strengthScore = 0;
  strengthScore += Math.min(passwordLength * 2, 40);

  if (hasUppercase) strengthScore += 15;
  if (hasLowercase) strengthScore += 15;
  if (hasNumbers) strengthScore += 15;
  if (hasSymbols) strengthScore += 15;

  if (passwordLength < 8) {
    strengthScore = Math.min(strengthScore, 40);
  }
  const safeScore = Math.max(5, Math.min(100, strengthScore));
  let strengthLabelText = "";
  let barColor = "";
  let barWidth = "";

  if (strengthScore < 40) {
    barColor = "#fc8181";
    strengthLabelText = "Weak";
    barWidth = "33%";
  } else if (strengthScore < 70) {
    barColor = "#fbd38d";
    strengthLabelText = "Medium";
    barWidth = "66%";
  } else {
    barColor = "#68d38d";
    strengthLabelText = "Strong";
    barWidth = "100%";
  }

  Bar.style.width = barWidth;
  Bar.style.backgroundColor = barColor;
  strengthLabel.textContent = strengthLabelText;
}

function createRandomPassword(
  length,
  includeUppercase,
  includeLowercase,
  includeNumber,
  includeSymbols,
) {
  let allCharacters = "";
  if (includeUppercase) allCharacters += uppercaseLetter;
  if (includeLowercase) allCharacters += lowercaseLetter;
  if (includeNumber) allCharacters += numbersCharacters;
  if (includeSymbols) allCharacters += symbolsCharacters;

  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = crypto.getRandomValues(new Uint32Array(1))[0] % allCharacters.length;
    password += allCharacters[randomIndex];
  }
  return password;
}

function showAlert(message) {
  const alertBox = document.getElementById("alert-box");

  alertBox.textContent = message;
  alertBox.classList.add("show");

  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 2500);
}
