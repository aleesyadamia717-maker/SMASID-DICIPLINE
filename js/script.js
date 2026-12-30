// ==========================================
// SMASID DISCIPLINE - MAIN JAVASCRIPT
// ==========================================

// 1. LANGUAGE TRANSLATIONS

const translations = {
ms: {
“system-title”: “SMASID DISCIPLINE”,
“welcome-title”: “SELAMAT DATANG”,
“system-description”: “Platform digital untuk memperkasakan disiplin murid serta menjadikan pengurusan disiplin sekolah lebih sistematik, teratur dan efisien.”,
“prefect-title”: “PENGAWAS”,
“prefect-description”: “Akses jadual tugasan, hantar laporan disiplin dan semak rekod tugasan anda.”,
“prefect-button”: “LOG MASUK”,
“teacher-title”: “GURU / PK HEM”,
“teacher-description”: “Urus rekod disiplin murid, pantau kesalahan berulang dan selia tugasan pengawas.”,
“teacher-button”: “LOG MASUK”,
“footer-description”: “Sistem Pengurusan Disiplin Sekolah”,

    "login-title": "LOG MASUK PENGAWAS",
    "login-description": "Sila masukkan maklumat akaun anda.",
    "user-label": "ID Pengguna",
    "password-label": "Kata Laluan",
    "login-button": "LOG MASUK",
    "guru-login-title": "LOG MASUK GURU / PK HEM"
},
en: {
    "system-title": "SMASID DISCIPLINE",
    "welcome-title": "WELCOME",
    "system-description": "A digital platform to empower student discipline and make school discipline management more systematic, organised and efficient.",
    "prefect-title": "PREFECT",
    "prefect-description": "Access duty schedules, submit discipline reports and review your duty records.",
    "prefect-button": "LOG IN",
    "teacher-title": "TEACHER / PK HEM",
    "teacher-description": "Manage student discipline records, monitor repeated offences and supervise prefect duties.",
    "teacher-button": "LOG IN",
    "footer-description": "School Discipline Management System",
    "login-title": "PREFECT LOGIN",
    "login-description": "Please enter your account information.",
    "user-label": "User ID",
    "password-label": "Password",
    "login-button": "LOG IN",
    "guru-login-title": "TEACHER / PK HEM LOGIN"
}

};

// 2. CHANGE LANGUAGE

function changeLanguage(language) {

if (!translations[language]) {
    return;
}
localStorage.setItem("smasidLanguage", language);
document.documentElement.lang = language;
const selectedTranslations = translations[language];
Object.keys(selectedTranslations).forEach(function(id) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = selectedTranslations[id];
    }
});
// Update login heading according to page
const loginTitle = document.getElementById("login-title");
if (loginTitle && document.body.dataset.loginType === "guru-pkhem") {
    loginTitle.textContent = selectedTranslations["guru-login-title"];
}

}

// 3. LOAD SAVED LANGUAGE

document.addEventListener(“DOMContentLoaded”, function() {

const savedLanguage =
    localStorage.getItem("smasidLanguage") ||
    localStorage.getItem("sm asidLanguage") ||
    "ms";
changeLanguage(savedLanguage);

});

// 4. DEMO LOGIN ACCOUNTS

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

// 5. LOGIN FUNCTION

function loginUser(event, loginType) {

event.preventDefault();
const userID = document.getElementById("userID").value.trim();
const password = document.getElementById("password").value.trim();
const message = document.getElementById("login-message");
if (!userID || !password) {
    message.textContent = "Sila lengkapkan semua maklumat.";
    return;
}
const account = demoAccounts[userID];
if (!account || account.password !== password) {
    message.textContent = "ID pengguna atau kata laluan tidak sah.";
    return;
}
if (loginType === "pengawas" && account.role !== "pengawas") {
    message.textContent = "Akaun ini bukan akaun pengawas.";
    return;
}
if (
    loginType === "guru-pkhem" &&
    account.role !== "guru" &&
    account.role !== "pkhem"
) {
    message.textContent = "Akaun ini bukan akaun guru atau PK HEM.";
    return;
}
// Save logged-in user information
const userData = {
    userID: userID,
    role: account.role
};
localStorage.setItem("smasidUser", JSON.stringify(userData));
// Redirect according to account role
if (account.role === "pengawas") {
    window.location.href = "../dashboard/pengawas.html";
} else if (account.role === "guru") {
    window.location.href = "../dashboard/guru-pkhem.html?role=guru";
} else if (account.role === "pkhem") {
    window.location.href = "../dashboard/guru-pkhem.html?role=pkhem";
}

}

// 6. LOGOUT FUNCTION

function logoutUser() {

localStorage.removeItem("smasidUser");
window.location.href = "../index.html";

}

console.log("SMASID JavaScript berjaya dimuatkan!");
