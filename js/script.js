// ==============================
// 1. LANGUAGE SYSTEM
// ==============================

alert("JavaScript SMASID berjaya dimuatkan!");

const translations = {

    ms: {
        "system-title": "SMASID DISCIPLINE",
        "welcome-title": "PILIH AKAUN ANDA",

        "system-description":
            "Platform digital untuk memperkasakan disiplin murid serta menjadikan pengurusan disiplin sekolah lebih sistematik, teratur dan efisien.",

        "prefect-title": "PENGAWAS",

        "prefect-description":
            "Log masuk sebagai pengawas sekolah.",

        "prefect-button": "Log Masuk →",

        "teacher-title": "GURU / PK HEM",

        "teacher-description":
            "Log masuk sebagai guru atau PK HEM.",

        "teacher-button": "Log Masuk →",

        "footer-description":
            "Sistem Pengurusan Disiplin Murid Digital"
    },

    en: {
        "system-title": "SMASID DISCIPLINE",
        "welcome-title": "SELECT YOUR ACCOUNT",

        "system-description":
            "A digital platform to empower student discipline and make school discipline management more systematic, organized and efficient.",

        "prefect-title": "PREFECT",

        "prefect-description":
            "Log in as a school prefect.",

        "prefect-button": "Log In →",

        "teacher-title": "TEACHER / PK HEM",

        "teacher-description":
            "Log in as a teacher or PK HEM.",

        "teacher-button": "Log In →",

        "footer-description":
            "Digital Student Discipline Management System"
    }

};


// ==============================
// 2. CHANGE LANGUAGE
// ==============================

function changeLanguage(language) {

    const selectedLanguage = translations[language];

    if (!selectedLanguage) return;

    for (const id in selectedLanguage) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = selectedLanguage[id];
        }

    }

    document.documentElement.lang = language;

    localStorage.setItem("sm asidLanguage", language);

}


// ==============================
// 3. LOAD SAVED LANGUAGE
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    const savedLanguage =
        localStorage.getItem("sm asidLanguage") || "ms";

    changeLanguage(savedLanguage);

});




// ==========================================
// SMASID DISCIPLINE - JAVASCRIPT
// ==========================================


// 1. TETAPAN BAHASA
const translations = {

    ms: {
        "system-title": "SMASID DISCIPLINE",
        "welcome-title": "Selamat Datang",
        "system-description":
            "Platform digital untuk memperkasakan disiplin murid serta menjadikan pengurusan disiplin sekolah lebih sistematik, teratur dan efisien.",

        "prefect-title": "PENGAWAS",
        "prefect-description":
            "Akses tugasan, hantar laporan dan semak rekod disiplin.",
        "prefect-button": "Log Masuk",

        "teacher-title": "GURU / PK HEM",
        "teacher-description":
            "Urus rekod disiplin, murid, pengawas dan tugasan.",
        "teacher-button": "Log Masuk",

        "footer-description":
            "Sistem Pengurusan Disiplin Murid",

        "login-title": "LOG MASUK",
        "login-description": "Sila masukkan maklumat akaun anda.",
        "user-label": "ID Pengguna",
        "password-label": "Kata Laluan",
        "login-button": "Log Masuk"
    },

    en: {
        "system-title": "SMASID DISCIPLINE",
        "welcome-title": "Welcome",
        "system-description":
            "A digital platform to empower student discipline and make school discipline management more systematic, organised and efficient.",

        "prefect-title": "PREFECT",
        "prefect-description":
            "Access duties, submit reports and check discipline records.",
        "prefect-button": "Login",

        "teacher-title": "TEACHER / SENIOR ASSISTANT",
        "teacher-description":
            "Manage discipline records, students, prefects and duties.",
        "teacher-button": "Login",

        "footer-description":
            "Student Discipline Management System",

        "login-title": "LOGIN",
        "login-description": "Please enter your account details.",
        "user-label": "User ID",
        "password-label": "Password",
        "login-button": "Login"
    }

};


// 2. FUNGSI TUKAR BAHASA

function changeLanguage(language) {

    const selectedLanguage = translations[language];

    if (!selectedLanguage) return;

    for (const id in selectedLanguage) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = selectedLanguage[id];
        }

    }

    // Terjemahan halaman login
    const loginTitle = document.querySelector(".login-card h2");
    const loginDescription = document.querySelector(".login-card p");
    const userLabel = document.querySelector('label[for="userID"]');
    const passwordLabel = document.querySelector('label[for="password"]');
    const loginButton = document.querySelector(".login-submit");

    if (loginTitle) {
        loginTitle.textContent =
            language === "ms"
                ? (loginTitle.dataset.originalTitle || "LOG MASUK")
                : "LOGIN";
    }

    if (loginDescription) {
        loginDescription.textContent = selectedLanguage["login-description"];
    }

    if (userLabel) {
        userLabel.textContent = selectedLanguage["user-label"];
    }

    if (passwordLabel) {
        passwordLabel.textContent = selectedLanguage["password-label"];
    }

    if (loginButton) {
        loginButton.textContent = selectedLanguage["login-button"];
    }

    // Simpan pilihan bahasa
    localStorage.setItem("sm asidLanguage", language);

}


// 3. AKAUN DEMO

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


// 4. FUNGSI LOGIN

function loginUser(event, loginType) {
alert("Fungsi login berjaya dipanggil!");
    event.preventDefault();

    const userID = document.getElementById("userID").value
        .trim()
        .toLowerCase();

    const password = document.getElementById("password").value;

    const message = document.getElementById("login-message");

    const account = demoAccounts[userID];

    // Semak akaun
    if (!account || account.password !== password) {

        message.textContent =
            "ID pengguna atau kata laluan tidak tepat.";

        message.style.color = "red";

        return;

    }

    // Semak jenis halaman login
    if (account.role !== loginType &&
        !(loginType === "guru-pkhem" &&
          (account.role === "guru" || account.role === "pkhem"))) {

        message.textContent =
            "Akaun ini tidak boleh digunakan pada halaman login ini.";

        message.style.color = "red";

        return;

    }

    // Simpan sesi pengguna
    localStorage.setItem("sm asidUser", JSON.stringify({
        userID: userID,
        role: account.role,
        loginTime: new Date().toISOString()
    }));

    message.textContent = "Log masuk berjaya!";

    message.style.color = "green";

    // Arahkan ke dashboard
    setTimeout(function () {

        if (account.role === "pengawas") {

            window.location.href = "../dashboard/pengawas.html";

        } else {

            window.location.href =
                "../dashboard/guru-pkhem.html?role=" + account.role;

        }

    }, 500);

}


// 5. BAHASA ASAL SEMASA HALAMAN DIBUKA

document.addEventListener("DOMContentLoaded", function () {

    const savedLanguage =
        localStorage.getItem("sm asidLanguage") || "ms";

    changeLanguage(savedLanguage);

});
