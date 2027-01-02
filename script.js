(() => {
  "use strict";

  const app = document.getElementById("app");
  if (!app) {
    console.error("SMASID: Elemen #app tidak dijumpai. Semak index.html.");
    return;
  }

  const DATA_KEY = "smasid_data_v2";
  const LANG_KEY = "smasid_language_v2";
  const SESSION_KEY = "smasid_session_v2";

  const text = {
    ms: {
      switchLang: "English", home: "Laman Utama", welcome: "SELAMAT DATANG KE",
      tagline: "Platform digital untuk memperkasakan disiplin murid serta menjadikan pengurusan disiplin sekolah lebih sistematik, teratur dan efisien.",
      chooseAccount: "Pilih Akaun Anda", chooseHint: "Sila pilih jenis akaun untuk meneruskan.",
      prefect: "PENGAWAS", staff: "GURU / PK HEM",
      prefectInfo: "Lihat jadual tugasan, hantar laporan disiplin dan semak tugasan anda.",
      staffInfo: "Urus murid, pantau rekod disiplin dan selia tugasan pengawas.",
      login: "LOG MASUK", prefectLogin: "LOG MASUK PENGAWAS",
      staffLogin: "LOG MASUK GURU / PK HEM", loginHint: "Masukkan maklumat akaun demo anda.",
      userId: "ID Pengguna", password: "Kata Laluan", enterId: "Masukkan ID pengguna",
      enterPassword: "Masukkan kata laluan", loginError: "ID pengguna atau kata laluan tidak sah.",
      roleError: "Akaun ini tidak dibenarkan pada halaman log masuk tersebut.",
      dashboard: "Dashboard", students: "Pengurusan Murid", records: "Rekod Disiplin",
      prefects: "Pengurusan Pengawas", staffSchedule: "Jadual Tugasan",
      settings: "Tetapan", mySchedule: "Jadual Tugasan", reportForm: "Borang Laporan",
      myReports: "Rekod Laporan", myDuties: "Tugasan Saya", logout: "Log Keluar",
      hello: "Selamat datang", totalStudents: "Jumlah Murid", totalRecords: "Jumlah Rekod",
      repeated: "Murid dengan Kes Berulang", totalPrefects: "Jumlah Pengawas",
      latestRecords: "Rekod Disiplin Terkini", studentName: "Nama Murid",
      form: "Tingkatan", className: "Kelas", offence: "Jenis Kesalahan",
      location: "Lokasi", date: "Tarikh", time: "Masa", reporter: "Nama Pengawas Pelapor",
      details: "Keterangan Tambahan", submit: "Hantar Laporan", save: "Simpan",
      cancel: "Batal", name: "Nama", demoId: "ID Demo", action: "Tindakan",
      view: "Lihat Profil", chooseStudent: "Pilih murid", noRecords: "Tiada rekod.",
      present: "Sahkan Hadir", absent: "Tidak Hadir", absenceReason: "Sebab tidak hadir",
      status: "Status", task: "Jenis Tugasan", prefectName: "Nama Pengawas",
      dutyDate: "Tarikh Bertugas", dutyLocation: "Lokasi Bertugas",
      createSchedule: "Cipta / Kemas Kini Jadual", addStudent: "Tambah Murid Demo",
      addPrefect: "Tambah Pengawas Demo", studentList: "Senarai Murid",
      studentProfile: "Profil Murid", repeatedOffences: "Kesalahan Berulang",
      displayLanguage: "Bahasa Paparan", resetData: "Set Semula Data Demo",
      resetConfirm: "Adakah anda pasti mahu set semula semua data demo?",
      saved: "Maklumat berjaya disimpan.", reportSaved: "Laporan berjaya dihantar.",
      presentSaved: "Kehadiran berjaya direkodkan.", absenceSaved: "Ketidakhadiran berjaya direkodkan.",
      prototypeNote: "Prototaip demonstrasi. Gunakan data rekaan sahaja.",
      demoAccounts: "Akaun demo", month: "Bulan", year: "Tahun",
      addRecord: "Tambah Rekod Manual", recordAdded: "Rekod berjaya ditambah.",
      repeatedNone: "Tiada kesalahan berulang direkodkan.",
      offenceCounts: "Statistik Jenis Kesalahan", monthlySchedule: "Jadual Bulanan",
      noSchedule: "Belum ada jadual tugasan untuk akaun ini.",
      dutyConfirm: "Sahkan kehadiran untuk tugasan ini?",
      reasonPrompt: "Masukkan sebab tidak hadir:", reasonRequired: "Sebab tidak hadir diperlukan.",
      reportAgain: "Tambah Rekod", profileHistory: "Sejarah Disiplin",
      reporterName: "Pengawas pelapor", studentAdded: "Murid demo berjaya ditambah.",
      prefectAdded: "Pengawas demo berjaya ditambah.", scheduleSaved: "Jadual tugasan berjaya disimpan.",
      noStudent: "Murid tidak dijumpai.", resetDone: "Data demo telah diset semula.",
      footer: "Sistem Pengurusan Disiplin Digital Sekolah", back: "Kembali",
      noPermission: "Akaun tidak mempunyai akses ke bahagian ini.",
      startTime: "Masa Mula", endTime: "Masa Tamat", attendanceNotes: "Catatan / Masalah",
      startTimePrompt: "Masukkan masa mula bertugas (contoh 07:30):",
      endTimePrompt: "Masukkan masa tamat bertugas (contoh 08:00):",
      attendanceNotesPrompt: "Catatan atau masalah (pilihan):"
    },
    en: {
      switchLang: "Bahasa Melayu", home: "Home", welcome: "WELCOME TO",
      tagline: "A digital platform to empower student discipline and make school discipline management more systematic, organised and efficient.",
      chooseAccount: "Select Your Account", chooseHint: "Please select an account type to continue.",
      prefect: "PREFECT", staff: "TEACHER / PK HEM",
      prefectInfo: "View duty schedules, submit discipline reports and review your duties.",
      staffInfo: "Manage students, monitor discipline records and supervise prefect duties.",
      login: "LOG IN", prefectLogin: "PREFECT LOGIN",
      staffLogin: "TEACHER / PK HEM LOGIN", loginHint: "Enter your demo account details.",
      userId: "User ID", password: "Password", enterId: "Enter user ID",
      enterPassword: "Enter password", loginError: "Invalid user ID or password.",
      roleError: "This account is not allowed on this login page.",
      dashboard: "Dashboard", students: "Student Management", records: "Discipline Records",
      prefects: "Prefect Management", staffSchedule: "Duty Schedule",
      settings: "Settings", mySchedule: "Duty Schedule", reportForm: "Report Form",
      myReports: "Report Records", myDuties: "My Duties", logout: "Log Out",
      hello: "Welcome", totalStudents: "Total Students", totalRecords: "Total Records",
      repeated: "Students with Repeated Cases", totalPrefects: "Total Prefects",
      latestRecords: "Latest Discipline Records", studentName: "Student Name",
      form: "Form", className: "Class", offence: "Offence Type",
      location: "Location", date: "Date", time: "Time", reporter: "Reporting Prefect",
      details: "Additional Details", submit: "Submit Report", save: "Save",
      cancel: "Cancel", name: "Name", demoId: "Demo ID", action: "Action",
      view: "View Profile", chooseStudent: "Select a student", noRecords: "No records.",
      present: "Confirm Present", absent: "Absent", absenceReason: "Reason for absence",
      status: "Status", task: "Task", prefectName: "Prefect Name",
      dutyDate: "Duty Date", dutyLocation: "Duty Location",
      createSchedule: "Create / Update Schedule", addStudent: "Add Demo Student",
      addPrefect: "Add Demo Prefect", studentList: "Student List",
      studentProfile: "Student Profile", repeatedOffences: "Repeated Offences",
      displayLanguage: "Display Language", resetData: "Reset Demo Data",
      resetConfirm: "Are you sure you want to reset all demo data?",
      saved: "Information saved successfully.", reportSaved: "Report submitted successfully.",
      presentSaved: "Attendance recorded successfully.", absenceSaved: "Absence recorded successfully.",
      prototypeNote: "Demonstration prototype. Use fictional data only.",
      demoAccounts: "Demo accounts", month: "Month", year: "Year",
      addRecord: "Add Manual Record", recordAdded: "Record added successfully.",
      repeatedNone: "No repeated offences recorded.",
      offenceCounts: "Offence Type Statistics", monthlySchedule: "Monthly Schedule",
      noSchedule: "There is no duty schedule for this account yet.",
      dutyConfirm: "Confirm attendance for this duty?",
      reasonPrompt: "Enter reason for absence:", reasonRequired: "A reason for absence is required.",
      reportAgain: "Add Another Record", profileHistory: "Discipline History",
      reporterName: "Reporting prefect", studentAdded: "Demo student added successfully.",
      prefectAdded: "Demo prefect added successfully.", scheduleSaved: "Duty schedule saved successfully.",
      noStudent: "Student not found.", resetDone: "Demo data has been reset.",
      footer: "School Digital Discipline Management System", back: "Back",
      noPermission: "This account does not have access to this section.",
      startTime: "Start Time", endTime: "End Time", attendanceNotes: "Notes / Issues",
      startTimePrompt: "Enter duty start time (e.g. 07:30):",
      endTimePrompt: "Enter duty end time (e.g. 08:00):",
      attendanceNotesPrompt: "Notes or issues (optional):"
    }
  };

  const accounts = {
    pengawas: { password: "12345", role: "prefect", name: "Pengawas Demo" },
    guru: { password: "67890", role: "teacher", name: "Guru Demo" },
    pkhem: { password: "34567", role: "pkhem", name: "PK HEM Demo" }
  };

  let language = localStorage.getItem(LANG_KEY) || "ms";
  let currentView = "home";
  let currentSection = "dashboard";
  let selectedStudentId = null;
  let flashMessage = "";

  const tr = key => (text[language] && text[language][key]) || key;
  const offenceNames = {
    "Lewat hadir": language === "ms" ? "Lewat hadir" : "Late arrival",
    "Kesalahan pakaian / uniform": language === "ms" ? "Kesalahan pakaian / uniform" : "Uniform violation",
    "Membawa telefon": language === "ms" ? "Membawa telefon" : "Bringing a phone",
    "Tidak mematuhi arahan": language === "ms" ? "Tidak mematuhi arahan" : "Failure to follow instructions",
    "Kesalahan asrama": language === "ms" ? "Kesalahan asrama" : "Hostel violation",
    "Lain-lain": language === "ms" ? "Lain-lain" : "Other"
  };
  function offenceOptions() {
    return Object.entries(offenceNames).map(([value, label]) =>
      `<option value="${escapeHtml(value)}">${escapeHtml(label)}</option>`
    ).join("");
  }
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const localDate = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  };
  const makeId = prefix => `${prefix}-${Date.now()}-${Math.floor(Math.random()*10000)}`;

  function seedData() {
    const today = localDate();
    return {
      students: [
        { id: "student-1", name: "Aiman Hakimi", ic: "DEMO-001", form: "4", className: "4A" },
        { id: "student-2", name: "Nur Aisyah", ic: "DEMO-002", form: "4", className: "4B" },
        { id: "student-3", name: "Daniel Amir", ic: "DEMO-003", form: "3", className: "3A" },
        { id: "student-4", name: "Sofia Irdina", ic: "DEMO-004", form: "2", className: "2A" }
      ],
      prefects: [
        { id: "pengawas", name: "Pengawas Demo" },
        { id: "prefect-2", name: "Haziq Demo" },
        { id: "prefect-3", name: "Alya Demo" }
      ],
      records: [
        { id: "record-1", studentId: "student-1", student: "Aiman Hakimi", form: "4", className: "4A", offence: "Lewat hadir", location: "Pintu pagar", date: today, time: "07:35", reporterId: "pengawas", reporter: "Pengawas Demo", details: "Rekod contoh untuk demonstrasi." },
        { id: "record-2", studentId: "student-1", student: "Aiman Hakimi", form: "4", className: "4A", offence: "Membawa telefon", location: "Blok A", date: today, time: "09:00", reporterId: "prefect-2", reporter: "Haziq Demo", details: "Rekod contoh untuk demonstrasi." },
        { id: "record-3", studentId: "student-2", student: "Nur Aisyah", form: "4", className: "4B", offence: "Kesalahan pakaian / uniform", location: "Dataran perhimpunan", date: today, time: "07:45", reporterId: "pengawas", reporter: "Pengawas Demo", details: "Rekod contoh untuk demonstrasi." }
      ],
      schedules: [
        { id: "duty-1", prefectId: "pengawas", prefectName: "Pengawas Demo", date: today, location: "Blok A", task: "Pemantauan kawasan", status: "Belum disahkan", reason: "" },
        { id: "duty-2", prefectId: "prefect-2", prefectName: "Haziq Demo", date: today, location: "Pintu pagar", task: "Kawalan lewat hadir", status: "Belum disahkan", reason: "" }
      ]
    };
  }

  function getData() {
    try {
      const saved = JSON.parse(localStorage.getItem(DATA_KEY));
      if (saved && Array.isArray(saved.students) && Array.isArray(saved.prefects) &&
          Array.isArray(saved.records) && Array.isArray(saved.schedules)) return saved;
    } catch (error) {
      console.warn("SMASID: Data demo tidak dapat dibaca, data baharu akan digunakan.", error);
    }
    const initial = seedData();
    saveData(initial);
    return initial;
  }

  function saveData(data) {
    try {
      localStorage.setItem(DATA_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      alert("Pelayar tidak dapat menyimpan data. Semak ruang simpanan browser.");
      console.error(error);
      return false;
    }
  }

  function getSession() {
    try { return JSON.parse(sessionStorage.getItem(SESSION_KEY)); }
    catch (error) { return null; }
  }
  function setSession(user) { sessionStorage.setItem(SESSION_KEY, JSON.stringify(user)); }
  function clearSession() { sessionStorage.removeItem(SESSION_KEY); }

  function topbar(showLogout = false) {
    const user = getSession();
    return `
      <header class="topbar">
        <a class="brand" href="#" data-action="home" aria-label="SMASID DISCIPLINE">
          <img class="brand-logo" src="logo-smasid.jpeg.jpg" alt="Logo SMASID">
          <span class="brand-name">SMASID DISCIPLINE</span>
        </a>
        <div class="top-actions">
          ${showLogout && user ? `<span class="role-pill">${user.role === "prefect" ? tr("prefect") : user.role === "pkhem" ? "PK HEM" : "GURU"}</span>` : ""}
          <button class="btn language-btn" type="button" data-action="language">${tr("switchLang")}</button>
          ${showLogout ? `<button class="btn btn-soft" type="button" data-action="logout">${tr("logout")}</button>` : ""}
        </div>
      </header>`;
  }

  function footer() {
    return `<footer class="app-footer"><strong>© 2027 SMASID DISCIPLINE</strong><br>${tr("footer")} · ${tr("prototypeNote")}</footer>`;
  }

  function page(content, showLogout = false) {
    app.innerHTML = topbar(showLogout) + content + footer();
  }

  function renderHome() {
    currentView = "home";
    page(`
      <main class="page-shell">
        <section class="hero">
          <img class="hero-logo" src="logo-smasid.jpeg.jpg" alt="Logo SMASID">
          <div class="eyebrow">${tr("welcome")}</div>
          <h1>SMASID DISCIPLINE</h1>
          <p>${tr("tagline")}</p>
        </section>
        <section class="section-heading">
          <h2>${tr("chooseAccount")}</h2>
          <p>${tr("chooseHint")}</p>
        </section>
        <section class="account-grid">
          <button class="account-card" type="button" data-action="login-prefect">
            <span class="account-icon">♙</span>
            <h3>${tr("prefect")}</h3>
            <p>${tr("prefectInfo")}</p>
            <span class="btn btn-primary">${tr("login")} →</span>
          </button>
          <button class="account-card" type="button" data-action="login-staff">
            <span class="account-icon">▣</span>
            <h3>${tr("staff")}</h3>
            <p>${tr("staffInfo")}</p>
            <span class="btn btn-primary">${tr("login")} →</span>
          </button>
        </section>
      </main>`);
  }

  function renderLogin(kind) {
    currentView = kind === "prefect" ? "login-prefect" : "login-staff";
    const heading = kind === "prefect" ? tr("prefectLogin") : tr("staffLogin");
    page(`
      <main class="page-shell">
        <section class="auth-wrap">
          <div class="auth-card">
            <img class="hero-logo" src="logo-smasid.jpeg.jpg" alt="Logo SMASID">
            <div class="eyebrow">SMASID DISCIPLINE</div>
            <h1>${heading}</h1>
            <p class="muted">${tr("loginHint")}</p>
            <form id="login-form" data-kind="${kind}">
              <div class="field">
                <label for="login-id">${tr("userId")}</label>
                <input id="login-id" name="userId" type="text" placeholder="${tr("enterId")}" autocomplete="username" required>
              </div>
           <div class="field">
  <label for="login-password">${tr("password")}</label>
  <div class="password-input-wrap">
    <input
      id="login-password"
      name="password"
      type="password"
      placeholder="${tr("enterPassword")}"
      autocomplete="current-password"
      required
    >
    <button
      class="password-toggle"
      type="button"
      data-action="toggle-password"
      aria-label="Tunjukkan kata laluan"
      aria-pressed="false"
      title="Tunjukkan kata laluan"
    >👁</button>
  </div>
</div>
              <button class="btn btn-primary btn-full" type="submit">${tr("login")}</button>
              <p class="form-message" id="login-message" role="alert"></p>
            </form>
            <div class="demo-note">
              <strong>${tr("demoAccounts")}</strong><br>
              Pengawas: <b>pengawas / 12345</b><br>
              Guru: <b>guru / 67890</b><br>
              PK HEM: <b>pkhem / 34567</b>
            </div>
            <button class="btn btn-soft" type="button" data-action="home" style="margin-top:16px">${tr("back")}</button>
          </div>
        </section>
      </main>`);
  }

  function emptyState() { return `<div class="empty-state">${tr("noRecords")}</div>`; }

  function makeTable(headers, rows) {
    if (!rows.length) return emptyState();
    return `<div class="table-wrap"><table><thead><tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>`;
  }

  function renderScheduleList(items) {
    if (!items.length) return `<div class="empty-state">${tr("noSchedule")}</div>`;
    return `<div class="list-stack">${items.slice().sort((a,b) => a.date.localeCompare(b.date)).map(item => `
      <div class="list-item">
        <div><strong>${escapeHtml(item.date)} · ${escapeHtml(item.location)}</strong>
          <small>${escapeHtml(item.task)} · ${escapeHtml(item.prefectName)}</small></div>
        <span class="status ${item.status === "Hadir" ? "good" : item.status === "Tidak Hadir" ? "bad" : ""}">${escapeHtml(item.status)}</span>
      </div>`).join("")}</div>`;
  }

  function prefectFeatureCard(action, icon, title, description) {
    return `<button class="feature-card" type="button" data-action="${action}">
      <span class="feature-icon">${icon}</span><h3>${title}</h3><p>${description}</p>
    </button>`;
  }

  function renderPrefect(section = "dashboard") {
    const user = getSession();
    if (!user || user.role !== "prefect") { clearSession(); renderHome(); return; }
    currentView = "prefect";
    currentSection = section;
    const data = getData();
    const mySchedules = data.schedules.filter(item => item.prefectId === user.id);
    const myRecords = data.records.filter(item => item.reporterId === user.id);
    let content = "";

    if (section === "dashboard") {
      content = `
        <section class="feature-grid">
          ${prefectFeatureCard("prefect-schedule", "▦", tr("mySchedule"), tr("mySchedule"))}
          ${prefectFeatureCard("prefect-report", "＋", tr("reportForm"), tr("reportForm"))}
          ${prefectFeatureCard("prefect-reports", "▤", tr("myReports"), tr("myReports"))}
          ${prefectFeatureCard("prefect-duties", "✓", tr("myDuties"), tr("myDuties"))}
        </section>
        <section class="panel"><h3>${tr("mySchedule")}</h3>${renderScheduleList(mySchedules)}</section>`;
    } else if (section === "schedule") {
      content = `<section class="panel"><h2>${tr("monthlySchedule")}</h2>${renderScheduleList(mySchedules)}</section>`;
    } else if (section === "report") {
      content = `
        <section class="panel">
          <h2>${tr("reportForm")}</h2>
          <form id="report-form">
            <div class="field"><label>${tr("reporter")}</label><input value="${escapeHtml(user.name)}" readonly></div>
            <div class="field"><label for="report-student">${tr("studentName")}</label>
              <select id="report-student" name="studentId" required>
                <option value="">${tr("chooseStudent")}</option>
                ${data.students.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)} (${escapeHtml(s.className)})</option>`).join("")}
              </select>
            </div>
            <div class="field"><label for="report-offence">${tr("offence")}</label>
              <select id="report-offence" name="offence" required>
${offenceOptions()}
              </select>
            </div>
            <div class="form-grid">
              <div class="field"><label>${tr("location")}</label><input name="location" required></div>
              <div class="field"><label>${tr("date")}</label><input type="date" name="date" value="${localDate()}" required></div>
              <div class="field"><label>${tr("time")}</label><input type="time" name="time" required></div>
            </div>
            <div class="field"><label>${tr("details")}</label><textarea name="details"></textarea></div>
            <button class="btn btn-primary" type="submit">${tr("submit")}</button>
          </form>
        </section>`;
    } else if (section === "reports") {
      const rows = myRecords.slice().reverse().map(r => `<tr>
        <td>${escapeHtml(r.date)}</td><td>${escapeHtml(r.student)}</td>
        <td>${escapeHtml(r.offence)}</td><td>${escapeHtml(r.location)}</td>
        <td>${escapeHtml(r.time)}</td></tr>`);
      content = `<section class="panel">
        <div class="panel-header"><h2>${tr("myReports")}</h2><button class="btn btn-primary" data-action="prefect-report">${tr("reportAgain")}</button></div>
        ${makeTable([tr("date"),tr("studentName"),tr("offence"),tr("location"),tr("time")], rows)}
      </section>`;
    } else if (section === "duties") {
      const duties = mySchedules.length ? mySchedules.map(item => `
        <div class="list-item">
          <div><strong>${escapeHtml(item.date)} · ${escapeHtml(item.location)}</strong>
            <small>${escapeHtml(item.task)} · ${tr("status")}: ${escapeHtml(item.status)}</small>
            ${item.reason ? `<small>${tr("absenceReason")}: ${escapeHtml(item.reason)}</small>` : ""}
            ${item.startTime ? `<small>${tr("date")}: ${escapeHtml(item.attendanceDate || item.date)} · ${tr("startTime")}: ${escapeHtml(item.startTime)} · ${tr("endTime")}: ${escapeHtml(item.endTime || "")}</small>` : ""}
            ${item.attendanceNotes ? `<small>${tr("attendanceNotes")}: ${escapeHtml(item.attendanceNotes)}</small>` : ""}
          </div>
          <div class="inline-actions">
            <button class="btn btn-success btn-small" data-action="mark-present" data-id="${escapeHtml(item.id)}">${tr("present")}</button>
            <button class="btn btn-soft btn-small" data-action="mark-absent" data-id="${escapeHtml(item.id)}">${tr("absent")}</button>
          </div>
        </div>`).join("") : emptyState();
      content = `<section class="panel"><h2>${tr("myDuties")}</h2><div class="list-stack">${duties}</div></section>`;
    }

    page(`
      <main class="page-shell">
        <div class="page-heading">
          <div><div class="eyebrow">SMASID DISCIPLINE</div>
            <h1>${section === "dashboard" ? tr("dashboard") : section === "schedule" ? tr("mySchedule") : section === "report" ? tr("reportForm") : section === "reports" ? tr("myReports") : tr("myDuties")}</h1>
            <p class="muted">${tr("hello")}, ${escapeHtml(user.name)}</p>
          </div>
          <div class="heading-actions"><span class="role-pill">${tr("prefect")}</span></div>
        </div>
        ${section !== "dashboard" ? `<button class="btn btn-soft" data-action="prefect-dashboard" style="margin-bottom:16px">← ${tr("dashboard")}</button>` : ""}
        ${content}
      </main>`, true);
  }

  function statCard(label, value) {
    return `<div class="stat-card"><span>${label}</span><strong>${value}</strong></div>`;
  }

  function renderOffenceChart(records) {
    const counts = {};
    records.forEach(r => { counts[r.offence] = (counts[r.offence] || 0) + 1; });
    const items = Object.entries(counts).sort((a,b) => b[1] - a[1]);
    if (!items.length) return emptyState();
    const max = Math.max(...items.map(x => x[1]), 1);
    return `<div class="chart-list">${items.map(([name,count]) => `
      <div class="chart-row"><span>${escapeHtml(name)}</span>
        <div class="chart-track"><div class="chart-fill" style="width:${(count/max)*100}%"></div></div>
        <strong>${count}</strong></div>`).join("")}</div>`;
  }

  function staffNavigation(section) {
    const items = [
      ["dashboard", tr("dashboard")], ["students", tr("students")],
      ["records", tr("records")], ["prefects", tr("prefects")],
      ["schedule", tr("staffSchedule")], ["settings", tr("settings")]
    ];
    return `<aside class="sidebar"><div class="sidebar-title">MENU UTAMA</div><nav class="nav-list">
      ${items.map(([key,label]) => `<button class="nav-btn ${section===key?"active":""}" data-action="staff-section" data-section="${key}">${label}</button>`).join("")}
    </nav></aside>`;
  }

  function renderStaff(section = "dashboard", studentId = null) {
    const user = getSession();
    if (!user || !["teacher","pkhem"].includes(user.role)) { clearSession(); renderHome(); return; }
    currentView = "staff";
    currentSection = section;
    selectedStudentId = studentId;
    const data = getData();
    const repeatedStudentIds = new Set(data.records.filter(r => data.records.filter(x => x.studentId === r.studentId).length > 1).map(r => r.studentId));
    let content = "";

    if (section === "dashboard") {
      const latestRows = data.records.slice().reverse().slice(0,8).map(r => `<tr>
        <td>${escapeHtml(r.date)}</td><td>${escapeHtml(r.student)}</td><td>${escapeHtml(r.offence)}</td>
        <td>${escapeHtml(r.location)}</td><td>${escapeHtml(r.reporter)}</td></tr>`);
      content = `
        <section class="stats-grid">
          ${statCard(tr("totalStudents"), data.students.length)}
          ${statCard(tr("totalRecords"), data.records.length)}
          ${statCard(tr("repeated"), repeatedStudentIds.size)}
          ${statCard(tr("totalPrefects"), data.prefects.length)}
        </section>
        <section class="panel"><h2>${tr("offenceCounts")}</h2>${renderOffenceChart(data.records)}</section>
        <section class="panel"><h2>${tr("latestRecords")}</h2>
          ${makeTable([tr("date"),tr("studentName"),tr("offence"),tr("location"),tr("reporter")], latestRows)}
        </section>`;
    } else if (section === "students" && !studentId) {
      const rows = data.students.map(s => `<tr>
        <td>${escapeHtml(s.name)}</td><td>${escapeHtml(s.ic)}</td><td>${escapeHtml(s.className)}</td>
        <td>${escapeHtml(s.form)}</td><td><button class="btn btn-soft btn-small" data-action="student-profile" data-id="${escapeHtml(s.id)}">${tr("view")}</button></td>
      </tr>`);
      content = `
        <section class="panel">
          <div class="panel-header"><h2>${tr("studentList")}</h2><button class="btn btn-primary" data-action="toggle-student-form">${tr("addStudent")}</button></div>
          <form id="student-form" class="hidden">
            <div class="form-grid">
              <div class="field"><label>${tr("name")}</label><input name="name" required></div>
              <div class="field"><label>${tr("demoId")}</label><input name="ic" placeholder="DEMO-005" required></div>
              <div class="field"><label>${tr("form")}</label><input name="form" required></div>
              <div class="field"><label>${tr("className")}</label><input name="className" required></div>
            </div><button class="btn btn-primary" type="submit">${tr("save")}</button>
          </form>
          ${makeTable([tr("name"),tr("demoId"),tr("className"),tr("form"),tr("action")], rows)}
        </section>`;
    } else if (section === "students" && studentId) {
      const student = data.students.find(s => s.id === studentId);
      if (!student) content = `<section class="panel">${tr("noStudent")}</section>`;
      else {
        const history = data.records.filter(r => r.studentId === studentId);
        const counts = {};
        history.forEach(r => { counts[r.offence] = (counts[r.offence] || 0) + 1; });
        const repeats = Object.entries(counts).filter(([,count]) => count > 1);
        const rows = history.slice().reverse().map(r => `<tr><td>${escapeHtml(r.date)}</td><td>${escapeHtml(r.offence)}</td><td>${escapeHtml(r.location)}</td><td>${escapeHtml(r.reporter)}</td></tr>`);
        content = `<section class="panel">
          <button class="btn btn-soft btn-small" data-action="staff-section" data-section="students">← ${tr("studentList")}</button>
          <h2 style="margin-top:18px">${tr("studentProfile")}: ${escapeHtml(student.name)}</h2>
          <div class="two-column">
            <p><strong>${tr("demoId")}:</strong> ${escapeHtml(student.ic)}</p>
            <p><strong>${tr("className")}:</strong> ${escapeHtml(student.className)}</p>
            <p><strong>${tr("form")}:</strong> ${escapeHtml(student.form)}</p>
            <p><strong>${tr("totalRecords")}:</strong> ${history.length}</p>
          </div>
          <h3>${tr("repeatedOffences")}</h3>
          ${repeats.length ? repeats.map(([offence,count]) => `<p>${escapeHtml(offence)} — ${count} kali</p>`).join("") : `<p class="muted">${tr("repeatedNone")}</p>`}
          <h3>${tr("profileHistory")}</h3>
          ${makeTable([tr("date"),tr("offence"),tr("location"),tr("reporter")], rows)}
        </section>`;
      }
    } else if (section === "records") {
      const rows = data.records.slice().reverse().map(r => `<tr>
        <td>${escapeHtml(r.date)}</td><td>${escapeHtml(r.student)}</td><td>${escapeHtml(r.offence)}</td>
        <td>${escapeHtml(r.location)}</td><td>${escapeHtml(r.reporter)}</td></tr>`);
      content = `
        <section class="panel">
          <div class="panel-header"><h2>${tr("records")}</h2><button class="btn btn-primary" data-action="toggle-record-form">${tr("addRecord")}</button></div>
          <form id="manual-record-form" class="hidden">
            <div class="form-grid">
              <div class="field"><label>${tr("studentName")}</label><select name="studentId" required>
                ${data.students.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join("")}
              </select></div>
              <div class="field"><label>${tr("offence")}</label><select name="offence" required>
${offenceOptions()}
              </select></div>
              <div class="field"><label>${tr("location")}</label><input name="location" required></div>
              <div class="field"><label>${tr("date")}</label><input type="date" name="date" value="${localDate()}" required></div>
              <div class="field"><label>${tr("time")}</label><input type="time" name="time" required></div>
            </div>
            <div class="field"><label>${tr("details")}</label><textarea name="details"></textarea></div>
            <button class="btn btn-primary" type="submit">${tr("save")}</button>
          </form>
          ${makeTable([tr("date"),tr("studentName"),tr("offence"),tr("location"),tr("reporter")], rows)}
        </section>`;
    } else if (section === "prefects") {
      const rows = data.prefects.map(p => `<tr><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.id)}</td><td>${data.schedules.filter(s => s.prefectId === p.id).length}</td></tr>`);
      content = `
        <section class="panel">
          <div class="panel-header"><h2>${tr("prefects")}</h2><button class="btn btn-primary" data-action="toggle-prefect-form">${tr("addPrefect")}</button></div>
          <form id="prefect-form" class="hidden">
            <div class="form-grid"><div class="field"><label>${tr("name")}</label><input name="name" required></div>
            <div class="field"><label>${tr("demoId")}</label><input name="id" placeholder="prefect-4" required></div></div>
            <button class="btn btn-primary" type="submit">${tr("save")}</button>
          </form>
          ${makeTable([tr("name"),tr("demoId"),tr("mySchedule")], rows)}
        </section>`;
    } else if (section === "schedule") {
      const scheduleRows = data.schedules.slice().sort((a,b) => a.date.localeCompare(b.date)).map(s => `<tr>
        <td>${escapeHtml(s.date)}</td><td>${escapeHtml(s.prefectName)}</td><td>${escapeHtml(s.location)}</td>
        <td>${escapeHtml(s.task)}</td><td>${escapeHtml(s.status)}</td></tr>`);
      content = `
        <section class="panel">
          <h2>${tr("createSchedule")}</h2>
          <form id="schedule-form">
            <div class="form-grid">
              <div class="field"><label>${tr("prefectName")}</label><select name="prefectId" required>
                ${data.prefects.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("")}
              </select></div>
              <div class="field"><label>${tr("dutyDate")}</label><input type="date" name="date" value="${localDate()}" required></div>
              <div class="field"><label>${tr("dutyLocation")}</label><input name="location" required></div>
              <div class="field"><label>${tr("task")}</label><input name="task" required></div>
            </div>
            <p class="notice">Jika pengawas dan tarikh yang sama sudah mempunyai jadual, maklumatnya akan dikemas kini.</p>
            <button class="btn btn-primary" type="submit">${tr("save")}</button>
          </form>
        </section>
        <section class="panel"><h2>${tr("monthlySchedule")}</h2>
          ${makeTable([tr("date"),tr("prefectName"),tr("location"),tr("task"),tr("status")], scheduleRows)}
        </section>`;
    } else if (section === "settings") {
      content = `
        <section class="panel">
          <h2>${tr("settings")}</h2>
          <p class="notice">${tr("prototypeNote")} Data LocalStorage hanya berada dalam browser/peranti yang sama.</p>
          <div class="field"><label>${tr("displayLanguage")}</label>
            <button class="btn btn-soft" data-action="language">${tr("switchLang")}</button></div>
          ${user.role === "pkhem" ? `<button class="btn btn-danger" data-action="reset-data">${tr("resetData")}</button>` : `<p class="muted">Pengurusan set semula data demo hanya tersedia kepada PK HEM.</p>`}
        </section>`;
    }

    const headingMap = {
      dashboard: tr("dashboard"), students: tr("students"), records: tr("records"),
      prefects: tr("prefects"), schedule: tr("staffSchedule"), settings: tr("settings")
    };
    page(`
      <main class="page-shell">
        <div class="dashboard-layout">
          ${staffNavigation(section)}
          <div class="dashboard-main">
            <div class="page-heading">
              <div><div class="eyebrow">SMASID DISCIPLINE</div><h1>${headingMap[section] || tr("dashboard")}</h1>
                <p class="muted">${tr("hello")}, ${escapeHtml(user.name)}</p></div>
              <div class="heading-actions"><span class="role-pill">${user.role === "pkhem" ? "PK HEM" : "GURU"}</span></div>
            </div>
            ${content}
          </div>
        </div>
      </main>`, true);
  }

  function renderCurrent() {
    if (currentView === "home") return renderHome();
    if (currentView === "login-prefect") return renderLogin("prefect");
    if (currentView === "login-staff") return renderLogin("staff");
    const user = getSession();
    if (user && user.role === "prefect") return renderPrefect(currentSection);
    if (user && ["teacher","pkhem"].includes(user.role)) return renderStaff(currentSection, selectedStudentId);
    clearSession();
    renderHome();
  }

  function showMessage(element, message, type) {
    if (!element) return;
    element.textContent = message;
    element.className = `form-message ${type || ""}`;
  }

  app.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    const user = getSession();
if (action === "toggle-password") {
  const passwordInput = document.getElementById("login-password");

  if (!passwordInput) return;

  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";

  button.setAttribute(
    "aria-label",
    isHidden ? "Sembunyikan kata laluan" : "Tunjukkan kata laluan"
  );
  button.setAttribute(
    "title",
    isHidden ? "Sembunyikan kata laluan" : "Tunjukkan kata laluan"
  );
  button.setAttribute("aria-pressed", String(isHidden));
}
else if (action === "home") {
    if (action === "home") { clearSession(); currentView = "home"; currentSection = "dashboard"; renderHome(); }
    else if (action === "language") {
      language = language === "ms" ? "en" : "ms";
      localStorage.setItem(LANG_KEY, language);
      renderCurrent();
    }
    else if (action === "login-prefect") renderLogin("prefect");
    else if (action === "login-staff") renderLogin("staff");
    else if (action === "logout") { clearSession(); currentView = "home"; renderHome(); }
    else if (action === "prefect-dashboard") renderPrefect("dashboard");
    else if (action === "prefect-schedule") renderPrefect("schedule");
    else if (action === "prefect-report") renderPrefect("report");
    else if (action === "prefect-reports") renderPrefect("reports");
    else if (action === "prefect-duties") renderPrefect("duties");
    else if (action === "staff-section") renderStaff(button.dataset.section);
    else if (action === "student-profile") renderStaff("students", button.dataset.id);
    else if (action === "toggle-student-form") document.getElementById("student-form")?.classList.toggle("hidden");
    else if (action === "toggle-prefect-form") document.getElementById("prefect-form")?.classList.toggle("hidden");
    else if (action === "toggle-record-form") document.getElementById("manual-record-form")?.classList.toggle("hidden");
    else if (action === "mark-present") {
      const data = getData();
      const duty = data.schedules.find(item => item.id === button.dataset.id && item.prefectId === user?.id);
      if (duty && confirm(tr("dutyConfirm"))) {
        const startTime = prompt(tr("startTimePrompt"), "07:30");
        if (startTime === null || !startTime.trim()) return;
        const endTime = prompt(tr("endTimePrompt"), "08:00");
        if (endTime === null || !endTime.trim()) return;
        const notes = prompt(tr("attendanceNotesPrompt"), "") || "";
        duty.status = "Hadir";
        duty.reason = "";
        duty.attendanceDate = localDate();
        duty.startTime = startTime.trim();
        duty.endTime = endTime.trim();
        duty.attendanceNotes = notes.trim();
        saveData(data);
        renderPrefect("duties");
        alert(tr("presentSaved"));
      }
    }
    else if (action === "mark-absent") {
      const data = getData();
      const duty = data.schedules.find(item => item.id === button.dataset.id && item.prefectId === user?.id);
      if (duty) {
        const reason = prompt(tr("reasonPrompt"));
        if (reason === null) return;
        if (!reason.trim()) { alert(tr("reasonRequired")); return; }
        duty.status = "Tidak Hadir"; duty.reason = reason.trim();
        saveData(data); renderPrefect("duties"); alert(tr("absenceSaved"));
      }
    }
    else if (action === "reset-data") {
      if (user && ["teacher","pkhem"].includes(user.role) && confirm(tr("resetConfirm"))) {
        localStorage.removeItem(DATA_KEY); renderStaff("dashboard"); alert(tr("resetDone"));
      }
    }
  });

  app.addEventListener("submit", event => {
    const form = event.target;
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());

    if (form.id === "login-form") {
      const id = String(values.userId || "").trim().toLowerCase();
      const password = String(values.password || "");
      const account = accounts[id];
      const kind = form.dataset.kind;
      const message = document.getElementById("login-message");

      if (!account || account.password !== password) {
        showMessage(message, tr("loginError"), "error");
        return;
      }
      if ((kind === "prefect" && account.role !== "prefect") ||
          (kind === "staff" && !["teacher","pkhem"].includes(account.role))) {
        showMessage(message, tr("roleError"), "error");
        return;
      }
      setSession({ id, role: account.role, name: account.name });
      currentSection = "dashboard";
      if (account.role === "prefect") renderPrefect("dashboard");
      else renderStaff("dashboard");
      return;
    }

    if (form.id === "report-form") {
      const data = getData();
      const user = getSession();
      const student = data.students.find(item => item.id === values.studentId);
      if (!student || !user || user.role !== "prefect") return;
      data.records.push({
        id: makeId("record"), studentId: student.id, student: student.name,
        form: student.form, className: student.className, offence: values.offence,
        location: values.location.trim(), date: values.date, time: values.time,
        reporterId: user.id, reporter: user.name, details: values.details.trim()
      });
      if (saveData(data)) { renderPrefect("reports"); alert(tr("reportSaved")); }
      return;
    }

    if (form.id === "student-form") {
      const data = getData();
      data.students.push({
        id: makeId("student"), name: values.name.trim(), ic: values.ic.trim(),
        form: values.form.trim(), className: values.className.trim()
      });
      if (saveData(data)) { renderStaff("students"); alert(tr("studentAdded")); }
      return;
    }

    if (form.id === "prefect-form") {
      const data = getData();
      const id = values.id.trim();
      if (data.prefects.some(item => item.id.toLowerCase() === id.toLowerCase())) {
        alert("ID demo ini sudah digunakan."); return;
      }
      data.prefects.push({ id, name: values.name.trim() });
      if (saveData(data)) { renderStaff("prefects"); alert(tr("prefectAdded")); }
      return;
    }

    if (form.id === "schedule-form") {
      const data = getData();
      const prefect = data.prefects.find(item => item.id === values.prefectId);
      if (!prefect) return;
      const existing = data.schedules.find(item => item.prefectId === prefect.id && item.date === values.date);
      if (existing) {
        existing.prefectName = prefect.name;
        existing.location = values.location.trim();
        existing.task = values.task.trim();
        existing.status = "Belum disahkan";
        existing.reason = "";
      } else {
        data.schedules.push({
          id: makeId("duty"), prefectId: prefect.id, prefectName: prefect.name,
          date: values.date, location: values.location.trim(), task: values.task.trim(),
          status: "Belum disahkan", reason: ""
        });
      }
      if (saveData(data)) { renderStaff("schedule"); alert(tr("scheduleSaved")); }
      return;
    }

    if (form.id === "manual-record-form") {
      const data = getData();
      const user = getSession();
      const student = data.students.find(item => item.id === values.studentId);
      if (!student || !user) return;
      data.records.push({
        id: makeId("record"), studentId: student.id, student: student.name,
        form: student.form, className: student.className, offence: values.offence,
        location: values.location.trim(), date: values.date, time: values.time,
        reporterId: user.id, reporter: user.name, details: values.details.trim()
      });
      if (saveData(data)) { renderStaff("records"); alert(tr("recordAdded")); }
    }
  });

  // Start the application. All pages are rendered inside #app.
  getData();
  renderHome();
})();
