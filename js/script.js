// ==============================
// 1. LANGUAGE SYSTEM
// ==============================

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
