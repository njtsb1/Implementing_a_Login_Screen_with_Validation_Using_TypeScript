const translations = {
  "en-US": {
    title: "Login",
    email: "Email",
    password: "Password",
    signIn: "Sign In",
    error: "Invalid email or password too short.",
    success: "Login successful!"
  },
  "pt-BR": {
    title: "Login",
    email: "Email",
    password: "Senha",
    signIn: "Entrar",
    error: "Email inválido ou senha muito curta.",
    success: "Login realizado com sucesso!"
  },
  "es-ES": {
    title: "Iniciar sesión",
    email: "Correo electrónico",
    password: "Contraseña",
    signIn: "Entrar",
    error: "Correo inválido o contraseña demasiado corta.",
    success: "¡Inicio de sesión exitoso!"
  }
};

// Theme toggle
const body = document.body;
const toggleThemeBtn = document.getElementById("toggleTheme");
toggleThemeBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");

  // Save theme preference
  const currentTheme = body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", currentTheme);
});

// Language support
const langSelect = document.getElementById("languageSelect");
const title = document.getElementById("title");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const errorMsg = document.getElementById("error");

function updateLanguage(lang) {
  const t = translations[lang];
  title.textContent = t.title;
  emailInput.placeholder = t.email;
  passwordInput.placeholder = t.password;
  submitBtn.textContent = t.signIn;
  errorMsg.textContent = "";

  // Save language preference
  localStorage.setItem("language", lang);
}

langSelect.addEventListener("change", (e) => {
  updateLanguage(e.target.value);
});

// Load saved preferences
const savedLang = localStorage.getItem("language") || "en-US";
const savedTheme = localStorage.getItem("theme") || "light";

// Apply saved language and theme
langSelect.value = savedLang;
updateLanguage(savedLang);
body.classList.add(savedTheme);

// Form validation
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const lang = langSelect.value;
  const t = translations[lang];

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email.includes("@") || password.length < 6) {
    errorMsg.textContent = t.error;
    return;
  }

  errorMsg.textContent = "";
  alert(t.success);
});
