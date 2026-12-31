let currentLanguage = localStorage.getItem("sm_lang") || "ms";


const translations = {

    ms: {
        button: "English",
        welcome: "SELAMAT DATANG KE",
        description: "Platform digital untuk memperkasakan disiplin murid serta menjadikan pengurusan disiplin sekolah lebih sistematik, teratur dan efisien.",
        accountTitle: "Pilih Akaun Anda",
        accountDescription: "Sila pilih jenis akaun untuk meneruskan.",
        prefectTitle: "PENGAWAS",
        prefectDescription: "Akses jadual tugasan dan penghantaran laporan disiplin.",
        teacherTitle: "GURU / PK HEM",
        teacherDescription: "Akses pengurusan murid, rekod disiplin dan pengawas.",
        login: "Log Masuk →",
        footer: "Sistem Pengurusan Disiplin Digital Sekolah"
    },

    en: {
        button: "Bahasa Melayu",
        welcome: "WELCOME TO",
        description: "A digital platform to empower student discipline and make school discipline management more systematic, organised and efficient.",
        accountTitle: "Select Your Account",
        accountDescription: "Please select your account type to continue.",
        prefectTitle: "PREFECT",
        prefectDescription: "Access duty schedules and submit discipline reports.",
        teacherTitle: "TEACHER / PK HEM",
        teacherDescription: "Access student management, discipline records and prefect management.",
        login: "Log In →",
        footer: "School Digital Discipline Management System"
    }

};


function displayLanguage() {

    const language = translations[currentLanguage];

    document.getElementById("languageButton").textContent = language.button;

    document.getElementById("welcomeText").textContent = language.welcome;

    document.getElementById("descriptionText").textContent = language.description;

    document.getElementById("accountTitle").textContent = language.accountTitle;

    document.getElementById("accountDescription").textContent = language.accountDescription;

    document.getElementById("prefectTitle").textContent = language.prefectTitle;

    document.getElementById("prefectDescription").textContent = language.prefectDescription;

    document.getElementById("teacherTitle").textContent = language.teacherTitle;

    document.getElementById("teacherDescription").textContent = language.teacherDescription;

    document.getElementById("prefectButton").textContent = language.login;

    document.getElementById("teacherButton").textContent = language.login;

    document.getElementById("footerText").textContent = language.footer;

}


function changeLanguage() {

    currentLanguage = currentLanguage === "ms" ? "en" : "ms";

    localStorage.setItem("sm_lang", currentLanguage);

    displayLanguage();

}


displayLanguage();
