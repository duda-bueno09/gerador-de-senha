const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const generateBtn = document.getElementById("generateBtn");

const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const CHARSETS = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%&*()_-+=<>?"
};

lengthSlider.addEventListener("input", () => {
    lengthValue.textContent = lengthSlider.value;
});

function secureRandom(max) {
    const array = new Uint32Array(1);
    const limit = Math.floor(4294967296 / max) * max;

    let random;

    do {
        crypto.getRandomValues(array);
        random = array[0];
    } while (random >= limit);

    return random % max;
}

function randomChar(chars) {
    return chars[secureRandom(chars.length)];
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = secureRandom(i + 1);
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function generatePassword() {

    const selectedSets = [];

    if (uppercase.checked)
        selectedSets.push(CHARSETS.uppercase);

    if (lowercase.checked)
        selectedSets.push(CHARSETS.lowercase);

    if (numbers.checked)
        selectedSets.push(CHARSETS.numbers);

    if (symbols.checked)
        selectedSets.push(CHARSETS.symbols);

    if (!selectedSets.length) {
        alert("Selecione pelo menos uma opção.");
        return;
    }

    const length = Number(lengthSlider.value);

    let password = [];

    selectedSets.forEach(set => {
        password.push(randomChar(set));
    });

    const allChars = selectedSets.join("");

    while (password.length < length) {
        password.push(randomChar(allChars));
    }

    password = shuffle(password).join("");

    passwordInput.value = password;

    evaluateStrength(password);
}

function evaluateStrength(password) {

    let score = 0;

    if (password.length >= 12) score++;
    if (password.length >= 16) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        strengthBar.style.width = "33%";
        strengthBar.style.background = "#ef4444";
        strengthText.textContent = "Força: Fraca";
    }
    else if (score <= 4) {
        strengthBar.style.width = "66%";
        strengthBar.style.background = "#f59e0b";
        strengthText.textContent = "Força: Média";
    }
    else {
        strengthBar.style.width = "100%";
        strengthBar.style.background = "#22c55e";
        strengthText.textContent = "Força: Forte";
    }
}

copyBtn.addEventListener("click", async () => {

    if (!passwordInput.value) return;

    try {
        await navigator.clipboard.writeText(passwordInput.value);

        const originalText = copyBtn.textContent;

        copyBtn.textContent = "Copiado ✓";

        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);

    } catch {
        alert("Falha ao copiar.");
    }
});

generateBtn.addEventListener("click", generatePassword);

generatePassword();