// ========== LOGIN VALIDASI ==========
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      const user = dataPengguna.find(u => u.email === email && u.password === password);
      if (user) {
        localStorage.setItem("userLogin", JSON.stringify(user));
        window.location.href = "dashboard.html";
      } else {
        alert("Email atau password salah.");
      }
    });
  }

  if (window.location.pathname.includes("dashboard.html")) {
  const hour = new Date().getHours();
  let greeting = "Semoga harimu menyenangkan 💙";

  if (hour >= 5 && hour < 11) greeting = "Selamat pagi, semangat belajar!";
  else if (hour >= 11 && hour < 15) greeting = "Selamat siang, tetap produktif!";
  else if (hour >= 15 && hour < 18) greeting = "Selamat sore, jangan lupa istirahat!";
  else greeting = "Selamat malam, waktunya tenang dan refleksi ✨";

  document.getElementById("greeting").textContent = greeting;

  const user = JSON.parse(localStorage.getItem("userLogin"));
  if (user) {
    document.getElementById("namaUser").textContent = user.nama;
    document.getElementById("roleUser").textContent = user.role;
    document.getElementById("lokasiUser").textContent = user.lokasi;
  } else {
    window.location.href = "index.html";
  }
}

  if (document.title.includes("Monitoring")) tampilkanMonitoringDO();
  if (document.title.includes("Rekap")) tampilkanRekap();
  if (document.title.includes("Histori")) tampilkanHistori();
  if (window.location.pathname.includes("stok.html")) tampilkanStok();
});

// ========== MODAL INTERAKSI ==========
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// ========== FUNGSI WARNA STATUS ==========
function getStatusClass(status) {
  const lower = status.toLowerCase();
  if (lower.includes("siap")) return "siap";
  if (lower.includes("perjalanan")) return "perjalanan";
  if (lower.includes("transit")) return "transit";
  if (lower.includes("dikirim")) return "dikirim";
  return "";
}

// ========== TRACKING PENGIRIMAN ==========
function cariDO() {
  const input = document.getElementById("inputDO").value.trim();
  const hasil = document.getElementById("hasilTracking");
  const data = dataTracking[input];

  if (data) {
    let riwayatHTML = '<div class="timeline">';
    data.riwayat.forEach((item, index) => {
      const isLast = index === data.riwayat.length - 1;
      riwayatHTML += `
        <div class="timeline-item ${isLast ? 'active' : ''}">
          <h4>${item.status}</h4>
          <p>${item.lokasi}</p>
          <p>${item.waktu}</p>
        </div>
      `;
    });
    riwayatHTML += '</div>';

    const statusClass = getStatusClass(data.status);
    hasil.innerHTML = `
      <h3>Nama Mahasiswa: ${data.nama}</h3>
      <p>Status Pengiriman: <span class="status ${statusClass}">${data.status}</span></p>
      <p>Tanggal Kirim: ${data.tanggalKirim}</p>
      <p>Jenis Paket: ${data.paket}</p>
      <p>Total Pembayaran: ${data.total}</p>
      ${riwayatHTML}
    `;
  } else {
    hasil.innerHTML = `<p style="color:red;">Nomor DO tidak ditemukan.</p>`;
  }
}

// ========== MONITORING PROGRESS DO ==========
function tampilkanMonitoringDO() {
  const tbody = document.querySelector("#tabelMonitoring tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  for (const noDO in dataTracking) {
    const data = dataTracking[noDO];
    const statusClass = getStatusClass(data.status);
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${noDO}</td>
      <td>${data.nama}</td>
      <td><span class="status ${statusClass}">${data.status}</span></td>
      <td>${data.tanggalKirim}</td>
      <td>${data.paket}</td>
      <td>${data.total}</td>
    `;
    tbody.appendChild(row);
  }
}

// ========== STOK BAHAN AJAR ==========
function getStokClass(stok) {
  if (stok > 300) return "stok-banyak";
  if (stok > 100) return "stok-sedang";
  return "stok-habis";
}

function getCoverFromJudul(judul) {
  const mapJudulKeFile = {
    "Pengantar Ilmu Komunikasi": "pengantar_komunikasi.jpg",
    "Manajemen Keuangan": "manajemen_keuangan.jpg",
    "Kepemimpinan": "kepemimpinan.jpg",
    "Mikrobiologi": "mikrobiologi.jpg",
    "PAUD Perkembangan": "paud_perkembangan.jpeg"
  };
  return `img/${mapJudulKeFile[judul] || "default.jpg"}`;
}
function tampilkanStok(filter = "all") {
  const tbody = document.querySelector("#tabelStok tbody");
  tbody.innerHTML = "";

  dataBahanAjar.forEach(item => {
    const stokClass = getStokClass(item.stok);
    if (
      filter === "all" ||
      (filter === "banyak" && stokClass === "stok-banyak") ||
      (filter === "sedang" && stokClass === "stok-sedang") ||
      (filter === "habis" && stokClass === "stok-habis")
    ) {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${item.namaBarang}</td>
        <td>${item.kodeLokasi}</td>
        <td>${item.jenisBarang}</td>
        <td>${item.edisi}</td>
        <td><span class="${stokClass}">${item.stok}</span></td>
        <td><button class="edit-btn" onclick="bukaEdit('${item.kodeBarang}')">Edit</button></td>
      `;
      tbody.appendChild(row);
    }
  });
}

function filterStok() {
  const value = document.getElementById("filterStok").value;
  tampilkanStok(value);
}

function bukaEdit(kodeBarang) {
  const item = dataBahanAjar.find(b => b.kodeBarang === kodeBarang);
  if (!item) return;

  const coverPath = getCoverFromJudul(item.namaBarang);
  document.getElementById("editCover").src = coverPath;
  document.getElementById("editCover").alt = item.namaBarang;

  document.getElementById("editNama").textContent = item.namaBarang;
  document.getElementById("editKodeBarang").textContent = item.kodeBarang;
  document.getElementById("editKodeLokasi").textContent = item.kodeLokasi;
  document.getElementById("editJenis").textContent = item.jenisBarang;
  document.getElementById("editEdisi").textContent = item.edisi;
  document.getElementById("editStok").textContent = item.stok;

  openModal("modalEdit");
}

// ========== PENDAFTARAN PENGGUNA ==========
function daftarPengguna() {
  const nama = document.querySelector('#registerModal input[placeholder="Nama Lengkap"]').value.trim();
  const email = document.querySelector('#registerModal input[placeholder="Email"]').value.trim();
  const password = document.querySelector('#registerModal input[placeholder="Password"]').value.trim();

  if (nama && email && password) {
    const sudahAda = dataPengguna.some(user => user.email === email);
    if (sudahAda) {
      alert("Email sudah terdaftar.");
    } else {
      const newUser = {
        id: dataPengguna.length + 1,
        nama,
        email,
        password,
        role: "UPBJJ-UT",
        lokasi: "Belum ditentukan"
      };
      dataPengguna.push(newUser);
      alert("Pendaftaran berhasil! Silakan login.");
      closeModal('registerModal');
    }
  } else {
    alert("Mohon isi semua data.");
  }
}

// ========== REKAP BAHAN AJAR ==========
function tampilkanRekap() {
  const tbody = document.querySelector("#tabelRekap tbody");
  tbody.innerHTML = "";

  dataBahanAjar.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.kodeLokasi}</td>
      <td>${item.kodeBarang}</td>
      <td>${item.namaBarang}</td>
      <td>${item.jenisBarang}</td>
      <td>${item.edisi}</td>
      <td>${item.stok}</td>
    `;
    tbody.appendChild(row);
  });
}
function tampilkanHistori() {
  const tbody = document.querySelector("#tabelHistori tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  for (const noDO in dataTracking) {
    const data = dataTracking[noDO];
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${noDO}</td>
      <td>${data.nama}</td>
      <td>${data.tanggalKirim}</td>
      <td>${data.paket}</td>
      <td>${data.total}</td>
    `;
    tbody.appendChild(row);
  }
}

if (document.title.includes("Histori")) {
  document.addEventListener("DOMContentLoaded", tampilkanHistori);
}