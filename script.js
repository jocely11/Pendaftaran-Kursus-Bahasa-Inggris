/* =========================================================
   FUNGSI 1: DATA MASTER PAKET KURSUS & ALAMAT CABANG
   ========================================================= */
const BRANCH_ADDRESSES = {
  "Jakarta Selatan": "Cabang Jakarta Selatan — Jl. Jend. Sudirman Kav. 45, Lt. 3",
  "Bandung": "Cabang Bandung — Jl. Ir. H. Juanda (Dago) No. 112",
  "Yogyakarta": "Cabang Yogyakarta — Jl. Kaliurang KM 5.2, Sleman",
  "Surabaya": "Cabang Surabaya — Jl. Raya Gubeng No. 28, Lt. 2"
};

const DEFAULT_PACKAGES = [
  {
    id: "toefl-reg",
    category: "TOEFL ITP",
    title: "TOEFL Preparation Reguler",
    description: "Program intensif 16 pertemuan fokus pada Listening Comprehension, Structure & Written Expression, serta Reading.",
    day: "Senin & Rabu",
    time: "18.30 – 20.30 WIB",
    room: "Ruang Cambridge A-01",
    facilities: "AC, Smart Board, Headset Audio Lab, Modul TOEFL ITP",
    quota: 5,
    originalPrice: 2000000,
    discountPrice: 1600000,
    rooms: [
      { label: "Ruang Kelas Utama", color: "#0f766e", desc: "Kapasitas maksimal 12 peserta dengan meja ergonomis dan proyektor interaktif." },
      { label: "Audio Listening Lab", color: "#15803d", desc: "Perangkat audio kedap suara untuk simulasi sesi Listening TOEFL." },
      { label: "Area Diskusi", color: "#1d4ed8", desc: "Ruang konsultasi pembahasan soal bersama tutor bersertifikat." }
    ]
  },
  {
    id: "ielts-acad",
    category: "IELTS Academic",
    title: "IELTS Academic Intensive",
    description: "Persiapan komprehensif 4 skill (Listening, Reading, Writing Task 1 & 2, serta Speaking 1-on-1 mock test).",
    day: "Selasa & Kamis",
    time: "19.00 – 21.00 WIB",
    room: "Ruang Oxford B-02",
    facilities: "Booth Speaking, AC, Wi-Fi High Speed, Bank Soal Cambridge",
    quota: 8,
    originalPrice: 2750000,
    discountPrice: 2200000,
    rooms: [
      { label: "Ruang Seminar IELTS", color: "#166534", desc: "Tata letak melingkar untuk latihan diskusi akademik dan peer-review." },
      { label: "Booth Speaking Test", color: "#0369a1", desc: "Ruang kedap suara khusus simulasi wawancara IELTS Speaking." },
      { label: "Reading Corner", color: "#4338ca", desc: "Perpustakaan mini koleksi buku Cambridge IELTS 10–19." }
    ]
  },
  {
    id: "toefl-weekend",
    category: "TOEFL ITP",
    title: "TOEFL Intensif Weekend",
    description: "Kelas akselerasi akhir pekan bagi mahasiswa dan profesional yang membutuhkan sertifikat skor dalam waktu singkat.",
    day: "Sabtu",
    time: "09.00 – 13.00 WIB",
    room: "Ruang Harvard C-03",
    facilities: "AC, Snack & Coffee Break, 3x Prediksi TOEFL Resmi",
    quota: 2,
    originalPrice: 1850000,
    discountPrice: 1480000,
    rooms: [
      { label: "Ruang Eksekutif C-03", color: "#15803d", desc: "Ruang kelas nyaman untuk sesi belajar intensif 4 jam." },
      { label: "Ruang Simulasi CBT", color: "#0f766e", desc: "Komputer siap pakai untuk uji coba tes berbasis komputer." },
      { label: "Lounge Peserta", color: "#b45309", desc: "Area istirahat dan coffee break selama jeda sesi Sabtu." }
    ]
  },
  {
    id: "toefl-ibt",
    category: "TOEFL iBT",
    title: "TOEFL iBT Mastery",
    description: "Latihan terpadu berbasis komputer (Integrated Speaking & Writing) untuk target studi lanjut luar negeri.",
    day: "Jumat & Sabtu",
    time: "16.00 – 18.00 WIB",
    room: "Lab Komputer D-01",
    facilities: "PC Workstation, Noise-Cancelling Mic, Simulasi Skor AI",
    quota: 4,
    originalPrice: 3000000,
    discountPrice: 2400000,
    rooms: [
      { label: "Lab Komputer iBT", color: "#1e40af", desc: "Dilengkapi perangkat PC dan mikrofon standar ujian iBT." },
      { label: "Ruang Klinik Writing", color: "#0f766e", desc: "Sesi bedah esai terintegrasi bersama pengajar." },
      { label: "Ruang Briefing", color: "#15803d", desc: "Ruang diskusi strategi manajemen waktu ujian." }
    ]
  }
];

/* =========================================================
   FUNGSI 2: MANAJEMEN STATE & PENYIMPANAN LOKAL
   ========================================================= */
let packages = JSON.parse(localStorage.getItem("lm_packages")) || DEFAULT_PACKAGES;
let currentUser = JSON.parse(localStorage.getItem("lm_current_user")) || null;
let enrolledCourse = JSON.parse(localStorage.getItem("lm_enrolled_course")) || null;
let selectedPackage = null;
let selectedSystemChannel = "QRIS";

function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

function saveState() {
  localStorage.setItem("lm_packages", JSON.stringify(packages));
  localStorage.setItem("lm_current_user", JSON.stringify(currentUser));
  localStorage.setItem("lm_enrolled_course", JSON.stringify(enrolledCourse));
}

function switchView(viewId) {
  ["auth-section", "home-section", "detail-section", "payment-section"].forEach((id) => {
    document.getElementById(id).classList.add("hidden");
  });
  document.getElementById(viewId).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   FUNGSI 3: AUTENTIKASI (SIGN UP, SIGN IN & VALIDASI SKOR)
   ========================================================= */
const tabSignIn = document.getElementById("tab-signin");
const tabSignUp = document.getElementById("tab-signup");
const formSignIn = document.getElementById("form-signin");
const formSignUp = document.getElementById("form-signup");
const testTypeSelect = document.getElementById("signup-test-type");
const targetScoreInput = document.getElementById("signup-target-score");
const scoreHint = document.getElementById("score-hint");

// Perpindahan tab Sign In / Sign Up
tabSignIn.addEventListener("click", () => {
  tabSignIn.classList.add("active");
  tabSignUp.classList.remove("active");
  formSignIn.classList.remove("hidden");
  formSignUp.classList.add("hidden");
});

tabSignUp.addEventListener("click", () => {
  tabSignUp.classList.add("active");
  tabSignIn.classList.remove("active");
  formSignUp.classList.remove("hidden");
  formSignIn.classList.add("hidden");
});

// Ubah petunjuk batas maksimal skor berdasarkan jenis tes
testTypeSelect.addEventListener("change", () => {
  const type = testTypeSelect.value;
  if (type === "TOEFL ITP") {
    scoreHint.textContent = "Maksimal skor TOEFL ITP adalah 677";
    targetScoreInput.placeholder = "Contoh: 580";
  } else if (type === "IELTS Academic") {
    scoreHint.textContent = "Maksimal band score IELTS adalah 9.0";
    targetScoreInput.placeholder = "Contoh: 7.0";
  } else {
    scoreHint.textContent = "Maksimal skor TOEFL iBT adalah 120";
    targetScoreInput.placeholder = "Contoh: 95";
  }
});

// Validasi batas skor sesuai ketentuan studi kasus
function validateTargetScore(testType, score) {
  if (isNaN(score) || score <= 0) {
    alert("Masukkan target skor yang valid!");
    return false;
  }
  if (testType === "TOEFL ITP" && score > 677) {
    alert("Skor TOEFL tidak boleh melebihi 677!");
    return false;
  }
  if (testType === "IELTS Academic" && score > 9.0) {
    alert("Skor IELTS tidak boleh melebihi 9.0!");
    return false;
  }
  if (testType === "TOEFL iBT" && score > 120) {
    alert("Skor TOEFL iBT tidak boleh melebihi 120!");
    return false;
  }
  return true;
}

// Proses Sign Up
formSignUp.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const phone = document.getElementById("signup-phone").value.trim();
  const location = document.getElementById("signup-location").value;
  const testType = testTypeSelect.value;
  const targetScore = parseFloat(targetScoreInput.value);

  if (!validateTargetScore(testType, targetScore)) {
    targetScoreInput.focus();
    return;
  }

  currentUser = { name, email, phone, location, testType, targetScore };
  enrolledCourse = null;
  saveState();
  initDashboard();
});

// Proses Sign In
formSignIn.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signin-email").value.trim();
  if (currentUser && currentUser.email === email) {
    initDashboard();
  } else {
    // Jika belum pernah daftar di browser ini, buat sesi dari email yang dimasukkan
    currentUser = {
      name: email.split("@")[0],
      email: email,
      phone: "081200000000",
      location: "Jakarta Selatan",
      testType: "TOEFL ITP",
      targetScore: 600
    };
    saveState();
    initDashboard();
  }
});

// Login Cepat Akun Demo
document.getElementById("btn-demo-login").addEventListener("click", () => {
  currentUser = {
    name: "Dimas Arya",
    email: "dimas.arya@mahasiswa.ac.id",
    phone: "081234567890",
    location: "Jakarta Selatan",
    testType: "TOEFL ITP",
    targetScore: 610
  };
  saveState();
  initDashboard();
});

// Logout
document.getElementById("btn-logout").addEventListener("click", () => {
  currentUser = null;
  localStorage.removeItem("lm_current_user");
  document.getElementById("main-navbar").classList.add("hidden");
  switchView("auth-section");
});

/* =========================================================
   FUNGSI 4: RENDER BERANDA, KUOTA & PEMBARUAN JADWAL AKTIF
   ========================================================= */
function initDashboard() {
  document.getElementById("main-navbar").classList.remove("hidden");
  document.getElementById("nav-user-name").textContent = `${currentUser.name} (${currentUser.location})`;
  document.getElementById("nav-user-target").textContent = `Target: ${currentUser.testType} ${currentUser.targetScore}`;
  document.getElementById("home-location-subtitle").textContent =
    `Lokasi Pilihan: ${BRANCH_ADDRESSES[currentUser.location] || currentUser.location}`;

  renderActiveSchedule();
  renderHomePackages();
  switchView("home-section");
}

// Memperbarui bagian Home untuk menampilkan hari, waktu, dan lokasi setelah terdaftar
function renderActiveSchedule() {
  const scheduleCard = document.getElementById("active-schedule-card");
  if (!enrolledCourse) {
    scheduleCard.classList.add("hidden");
    return;
  }

  scheduleCard.classList.remove("hidden");
  document.getElementById("active-pkg-name").textContent = enrolledCourse.title;
  document.getElementById("active-pkg-day").textContent = enrolledCourse.day;
  document.getElementById("active-pkg-time").textContent = enrolledCourse.time;
  document.getElementById("active-pkg-location").textContent = enrolledCourse.locationAddress;
  document.getElementById("active-pkg-room").textContent = enrolledCourse.room;
  document.getElementById("active-pkg-payment").textContent = enrolledCourse.paymentMethod;
}

function renderHomePackages() {
  const tbody = document.getElementById("quota-table-body");
  const grid = document.getElementById("packages-grid");
  tbody.innerHTML = "";
  grid.innerHTML = "";

  packages.forEach((pkg) => {
    // 1. Render baris tabel ringkasan jadwal & kuota
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${pkg.title}</strong></td>
      <td>${pkg.day}</td>
      <td>${pkg.time}</td>
      <td><span class="quota-pill ${pkg.quota <= 3 ? "low" : ""}">${pkg.quota} kursi tersisa</span></td>
    `;
    tbody.appendChild(tr);

    // 2. Render kartu paket persiapan TOEFL/IELTS
    const card = document.createElement("div");
    card.className = "package-card";
    card.innerHTML = `
      <div>
        <span class="pill-tag">${pkg.category}</span>
        <h3>${pkg.title}</h3>
        <p>${pkg.description}</p>
        <div class="pkg-meta">
          <div><strong>Jadwal:</strong> ${pkg.day} (${pkg.time})</div>
          <div><strong>Kuota:</strong> ${pkg.quota} kursi tersedia</div>
        </div>
      </div>
      <div>
        <div class="pkg-price">${formatRupiah(pkg.discountPrice)}</div>
        <button type="button" class="btn-primary btn-block" onclick="openPackageDetail('${pkg.id}')">
          Lihat Detail Paket
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* =========================================================
   FUNGSI 5: DETAIL PAKET & GALERI GAMBAR RUANGAN
   ========================================================= */
function openPackageDetail(packageId) {
  selectedPackage = packages.find((p) => p.id === packageId);
  if (!selectedPackage) return;

  document.getElementById("detail-category").textContent = selectedPackage.category;
  document.getElementById("detail-title").textContent = selectedPackage.title;
  document.getElementById("detail-desc").textContent = selectedPackage.description;
  document.getElementById("detail-quota").textContent = `${selectedPackage.quota} Kursi Tersedia`;
  document.getElementById("detail-day").textContent = selectedPackage.day;
  document.getElementById("detail-time").textContent = selectedPackage.time;
  document.getElementById("detail-location").textContent =
    BRANCH_ADDRESSES[currentUser.location] || currentUser.location;
  document.getElementById("detail-facilities").textContent = `${selectedPackage.room} — ${selectedPackage.facilities}`;
  document.getElementById("detail-original-price").textContent = formatRupiah(selectedPackage.originalPrice);
  document.getElementById("detail-final-price").textContent = formatRupiah(selectedPackage.discountPrice);

  // Render thumbnail ruangan
  const thumbContainer = document.getElementById("room-thumbnails");
  thumbContainer.innerHTML = "";
  selectedPackage.rooms.forEach((roomItem, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `thumb-btn ${index === 0 ? "active" : ""}`;
    btn.textContent = roomItem.label;
    btn.onclick = () => switchRoomImage(index);
    thumbContainer.appendChild(btn);
  });

  switchRoomImage(0);
  switchView("detail-section");
}

function switchRoomImage(index) {
  const roomData = selectedPackage.rooms[index];
  const buttons = document.querySelectorAll(".thumb-btn");
  buttons.forEach((btn, idx) => btn.classList.toggle("active", idx === index));

  // Render ilustrasi ruangan kelas berbasis SVG agar tajam & bebas broken link
  document.getElementById("room-main-preview").innerHTML = `
    <svg viewBox="0 0 420 220" width="100%" height="220">
      <rect width="420" height="220" fill="#e2e8f0" />
      <rect x="20" y="20" width="380" height="140" rx="8" fill="#ffffff" stroke="${roomData.color}" stroke-width="3" />
      <rect x="110" y="36" width="200" height="75" rx="4" fill="${roomData.color}" opacity="0.15" />
      <text x="210" y="70" text-anchor="middle" fill="${roomData.color}" font-size="15" font-weight="bold">
        ${selectedPackage.room}
      </text>
      <text x="210" y="92" text-anchor="middle" fill="#334155" font-size="12">
        ${roomData.label} — ${currentUser.location}
      </text>
      <rect x="55" y="130" width="70" height="20" rx="4" fill="${roomData.color}" />
      <rect x="175" y="130" width="70" height="20" rx="4" fill="${roomData.color}" />
      <rect x="295" y="130" width="70" height="20" rx="4" fill="${roomData.color}" />
      <text x="210" y="192" text-anchor="middle" fill="#475569" font-size="11">
        Fasilitas Terverifikasi • Lingkungan Belajar Kondusif
      </text>
    </svg>
  `;
  document.getElementById("room-caption").textContent = roomData.desc;
}

document.getElementById("btn-back-home").addEventListener("click", () => switchView("home-section"));

/* =========================================================
   FUNGSI 6: PEMILIHAN PEMBAYARAN & KONFIRMASI PENDAFTARAN
   ========================================================= */
document.getElementById("btn-go-register").addEventListener("click", () => {
  if (selectedPackage.quota <= 0) {
    alert("Maaf, kuota untuk paket ini sudah penuh.");
    return;
  }

  document.getElementById("pay-user-name").textContent = currentUser.name;
  document.getElementById("pay-pkg-name").textContent = selectedPackage.title;
  document.getElementById("pay-pkg-schedule").textContent = `${selectedPackage.day}, ${selectedPackage.time}`;
  document.getElementById("pay-pkg-location").textContent =
    BRANCH_ADDRESSES[currentUser.location] || currentUser.location;
  document.getElementById("pay-total-amount").textContent = formatRupiah(selectedPackage.discountPrice);
  document.getElementById("dp-amount-text").textContent = formatRupiah(selectedPackage.discountPrice / 2);

  switchView("payment-section");
});

document.getElementById("btn-back-detail").addEventListener("click", () => switchView("detail-section"));

// Tampilkan sub-pilihan QRIS / VA jika user memilih "Bayar di Sistem"
document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
  radio.addEventListener("change", (e) => {
    const systemBox = document.getElementById("system-payment-box");
    if (e.target.value === "Bayar di Sistem") {
      systemBox.classList.remove("hidden");
    } else {
      systemBox.classList.add("hidden");
    }
  });
});

// Switch antara QRIS dan Virtual Account (VA)
document.querySelectorAll(".channel-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".channel-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSystemChannel = btn.dataset.channel;

    if (selectedSystemChannel === "QRIS") {
      document.getElementById("channel-qris-panel").classList.remove("hidden");
      document.getElementById("channel-va-panel").classList.add("hidden");
    } else {
      document.getElementById("channel-qris-panel").classList.add("hidden");
      document.getElementById("channel-va-panel").classList.remove("hidden");
    }
  });
});

// Konfirmasi pendaftaran -> Kurangi kuota -> Update halaman Home
document.getElementById("form-payment").addEventListener("submit", (e) => {
  e.preventDefault();
  const baseMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
  const finalMethod = baseMethod === "Bayar di Sistem"
    ? `Bayar di Sistem (${selectedSystemChannel})`
    : baseMethod;

  // Kurangi sisa kuota pada paket yang dipilih
  packages = packages.map((pkg) => {
    if (pkg.id === selectedPackage.id && pkg.quota > 0) {
      return { ...pkg, quota: pkg.quota - 1 };
    }
    return pkg;
  });

  // Simpan detail jadwal aktif pengguna untuk ditampilkan di Home
  enrolledCourse = {
    title: selectedPackage.title,
    day: selectedPackage.day,
    time: selectedPackage.time,
    room: selectedPackage.room,
    locationAddress: BRANCH_ADDRESSES[currentUser.location] || currentUser.location,
    paymentMethod: finalMethod
  };

  saveState();
  alert(`Pendaftaran berhasil! Jadwal kursus ${selectedPackage.title} telah ditambahkan ke beranda Anda.`);
  initDashboard();
});

// Inisialisasi otomatis jika pengguna sudah login sebelumnya
if (currentUser) {
  initDashboard();
}