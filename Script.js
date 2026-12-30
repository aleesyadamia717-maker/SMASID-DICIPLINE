// =============================
// SMASID DISCIPLINE
// LANGUAGE SWITCHER
// =============================

const translations = {

    ms: {
        welcome: "SELECT YOUR ACCOUNT",
        description: "Platform digital untuk memperkasakan disiplin murid serta menjadikan pengurusan disiplin sekolah lebih sistematik, teratur dan efisien.",

        prefect: "PENGAWAS",
        prefectDescription: "Log masuk sebagai pengawas sekolah.",
        login: "Log Masuk",

        teacher: "GURU / PK HEM",
        teacherDescription: "Log masuk sebagai guru atau PK HEM.",

        footer: "Sistem Pengurusan Disiplin Murid Digital"
    },

    en: {
        welcome: "SELECT YOUR ACCOUNT",
        description: "A digital platform to empower student discipline and make school discipline management more systematic, organized and efficient.",

        prefect: "PREFECT",
        prefectDescription: "Log in as a school prefect.",
        login: "Log In",

        teacher: "TEACHER / PK HEM",
        teacherDescription: "Log in as a teacher or PK HEM.",

        footer: "Digital Student Discipline Management System"
    }

};


// CHANGE LANGUAGE FUNCTION

function changeLanguage(language) {

    localStorage.setItem("sm asidLanguage", language);

    document.getElementById("welcome-title").textContent =
        translations[language].welcome;

    document.getElementById("system-description").textContent =
        translations[language].description;

    document.getElementById("prefect-title").textContent =
        translations[language].prefect;

    document.getElementById("prefect-description").textContent =
        translations[language].prefectDescription;

    document.getElementById("prefect-button").textContent =
        translations[language].login + " →";

    document.getElementById("teacher-title").textContent =
        translations[language].teacher;

    document.getElementById("teacher-description").textContent =
        translations[language].teacherDescription;

    document.getElementById("teacher-button").textContent =
        translations[language].login + " →";

    document.getElementById("footer-description").textContent =
        translations[language].footer;

}


// LOAD SAVED LANGUAGE

const savedLanguage =
    localStorage.getItem("sm asidLanguage") || "ms";

changeLanguage(savedLanguage);
