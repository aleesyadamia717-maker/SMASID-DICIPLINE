// ==================================================
// SMASID DISCIPLINE
// MAIN JAVASCRIPT SYSTEM
// ==================================================

// ==================================================
// 1. LANGUAGE TRANSLATIONS
// ==================================================

const translations = {

ms: {
    "back": "← Kembali",
    "login-prefect": "LOG MASUK PENGAWAS",
    "login-teacher": "LOG MASUK GURU / PK HEM",
    "description": "Sila masukkan ID pengguna dan kata laluan anda.",
    "user-label": "ID Pengguna",
    "password-label": "Kata Laluan",
    "user-placeholder": "Masukkan ID pengguna",
    "password-placeholder": "Masukkan kata laluan",
    "login-button": "LOG MASUK",
    "empty": "Sila lengkapkan semua maklumat.",
    "invalid": "ID pengguna atau kata laluan tidak sah.",
    "wrong-prefect": "Akaun ini bukan akaun pengawas.",
    "wrong-teacher": "Akaun ini bukan akaun guru atau PK HEM.",
    "success": "Log masuk berjaya!",
    "footer": "© 2026 SMASID DISCIPLINE"
},
en: {
    "back": "← Back",
    "login-prefect": "PREFECT LOGIN",
    "login-teacher": "TEACHER / PK HEM LOGIN",
    "description": "Please enter your user ID and password.",
    "user-label": "User ID",
    "password-label": "Password",
    "user-placeholder": "Enter your user ID",
    "password-placeholder": "Enter your password",
    "login-button": "LOG IN",
    "empty": "Please complete all fields.",
    "invalid": "Invalid user ID or password.",
    "wrong-prefect": "This is not a prefect account.",
    "wrong-teacher": "This is not a teacher or PK HEM account.",
    "success": "Login successful!",
    "footer": "© 2026 SMASID DISCIPLINE"
}

};

// ==================================================
// 2. CURRENT LANGUAGE
// ==================================================

let currentLanguage = “ms”;

function changeLanguage(language) {

if (!translations[language]) {
    return;
}
currentLanguage = language;
localStorage.setItem("smasidLanguage", language);
document.documentElement.lang = language;
const t = translations[language];
const loginType = document.body.dataset.loginType;
const elements = {
    "back-button": t.back,
    "login-description": t.description,
    "user-label": t["user-label"],
    "password-label": t["password-label"],
    "login-button": t["login-button"]
};
Object.keys(elements).forEach(function(id) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = elements[id];
    }
});
// Change login title
const title = document.getElementById("login-title");
if (title) {
    if (loginType === "pengawas") {
        title.textContent = t["login-prefect"];
    }
    else if (loginType === "guru-pkhem") {
        title.textContent = t["login-teacher"];
    }
}
// Change input placeholders
const userInput = document.getElementById("userID");
if (userInput) {
    userInput.placeholder = t["user-placeholder"];
}
const passwordInput = document.getElementById("password");
if (passwordInput) {
    passwordInput.placeholder = t["password-placeholder"];
}
// Change footer
const footer = document.querySelector(".prefect-footer p");
if (footer) {
    footer.textContent = t.footer;
}

}

// ==================================================
// 3. LOAD SAVED LANGUAGE
// ==================================================

function loadLanguage() {

const savedLanguage = localStorage.getItem("smasidLanguage") || "ms";
changeLanguage(savedLanguage);

}

// ==================================================
// 4. DEMO USER ACCOUNTS
// ==================================================

const demoAccounts = {

pengawas: {
    password: "12345",
    role: "pengawas"
},
guru: {
    password: "67890",
    role: "guru"
},
pkhem: {
    password: "34567",
    role: "pkhem"
}

};

// ==================================================
// 5. LOGIN FUNCTION
// ==================================================

function loginUser(event, loginType) {

event.preventDefault();
const userID = document.getElementById("userID").value.trim();
const password = document.getElementById("password").value.trim();
const message = document.getElementById("login-message");
const t = translations[currentLanguage];
message.textContent = "";
// Check empty fields
if (userID === "" || password === "") {
    message.textContent = t.empty;
    return;
}
// Check account
const account = demoAccounts[userID];
if (!account || account.password !== password) {
    message.textContent = t.invalid;
    return;
}
// Check account type
if (loginType === "pengawas" && account.role !== "pengawas") {
    message.textContent = t["wrong-prefect"];
    return;
}
if (
    loginType === "guru-pkhem" &&
    account.role !== "guru" &&
    account.role !== "pkhem"
) {
    message.textContent = t["wrong-teacher"];
    return;
}
// Save user session
const userData = {
    userID: userID,
    role: account.role,
    loginTime: new Date().toISOString()
};
localStorage.setItem("smasidUser", JSON.stringify(userData));
message.textContent = t.success;
// Redirect to dashboard
setTimeout(function() {
    if (account.role === "pengawas") {
        window.location.href = "../dashboard/pengawas.html";
    }
    else if (account.role === "guru") {
        window.location.href = "../dashboard/guru-pkhem.html?role=guru";
    }
    else if (account.role === "pkhem") {
        window.location.href = "../dashboard/guru-pkhem.html?role=pkhem";
    }
}, 500);

}

// ==================================================
// 6. LOGOUT FUNCTION
// ==================================================

function logoutUser() {

localStorage.removeItem("smasidUser");
window.location.href = "../index.html";

}

// ==================================================
// 7. INITIALISE SYSTEM
// ==================================================

document.addEventListener(“DOMContentLoaded”, function() {

// Load saved language
loadLanguage();
// Connect login form
const loginForm = document.getElementById("login-form");
if (loginForm) {
    const loginType = document.body.dataset.loginType;
    loginForm.addEventListener("submit", function(event) {
        loginUser(event, loginType);
    });
}

});
