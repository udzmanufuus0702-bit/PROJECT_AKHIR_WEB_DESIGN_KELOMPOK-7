const params = new URLSearchParams(window.location.search);
const namaPantaiURL = params.get("pantai");

const indexPantaiURL = namaPantaiURL
  ? DATA_PANTAI.findIndex(function (p) {
      return p.nama_pantai.toLowerCase() === namaPantaiURL.toLowerCase();
    })
  : -1;

const state = {
  beachIndex: indexPantaiURL !== -1
    ? indexPantaiURL
    : DATA_PANTAI.findIndex(function (p) {
        return p.nama_pantai === "Pantai Drini";
      }),
  dewasa: 2,
  anak: 1,
  parkir: "motor"
};

function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

function populateBeaches() {
  const select = document.getElementById("input-destinasi");
  select.innerHTML = "";

  const placeholderOpt = document.createElement("option");
  placeholderOpt.value = "";
  placeholderOpt.textContent = "Pilih pantai yang akan dikunjungi";
  placeholderOpt.disabled = true;
  select.appendChild(placeholderOpt);

  DATA_PANTAI.forEach(function (pantai, idx) {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = pantai.nama_pantai;
    if (idx === state.beachIndex) opt.selected = true;
    select.appendChild(opt);
  });
}

function adjustVisitor(type, delta) {
  const current = type === "dewasa" ? state.dewasa : state.anak;
  const other = type === "dewasa" ? state.anak : state.dewasa;
  const next = current + delta;

  if (next < 0) return;
  if (next + other > MAX_QUOTA) {
    showToast("Kuota habis. Maksimal " + MAX_QUOTA + " pengunjung per pemesanan.");
    return;
  }
  if (next + other < 1) {
    showToast("Minimal 1 pengunjung diperlukan.");
    return;
  }

  if (type === "dewasa") state.dewasa = next;
  else state.anak = next;
  renderForm();
}

function setParking(type) {
  state.parkir = type;
  renderForm();
}

function updateParkingButtons() {
  ["motor", "mobil", "none"].forEach(function (mode) {
    const btn = document.getElementById("btn-parkir-" + mode);
    if (!btn) return;
    btn.classList.toggle("is-active", state.parkir === mode);
  });
}

function renderForm() {
  const beach = DATA_PANTAI[state.beachIndex] || DATA_PANTAI[0];
  const totalPengunjung = state.dewasa + state.anak;
  const sisaKuota = Math.min(MAX_QUOTA, Math.max(0, MAX_QUOTA - totalPengunjung));

  document.getElementById("hint-dewasa").textContent = "(" + formatCompactRb(beach.tiket_dewasa_rp) + ")";
  document.getElementById("hint-anak").textContent = "(" + formatCompactRb(beach.tiket_anak_rp) + ")";
  document.getElementById("val-dewasa").textContent = String(state.dewasa);
  document.getElementById("val-anak").textContent = String(state.anak);

  document.getElementById("form-quota-text").textContent = sisaKuota + " dari " + MAX_QUOTA;
  document.getElementById("form-quota-range-label").textContent =
    "Dipesan: " + totalPengunjung + " • Sisa: " + sisaKuota;
  document.getElementById("quota-range-slider").value = String(sisaKuota);

  document.getElementById("price-opt-motor").textContent = formatShortRp(beach.parkir_motor_rp);
  document.getElementById("price-opt-mobil").textContent = formatShortRp(beach.parkir_mobil_rp);
  updateParkingButtons();
}

function handleCheckout(e) {
  e.preventDefault();

  const nama = document.getElementById("input-nama").value.trim();
  const tanggal = document.getElementById("input-tanggal").value;
  if (!nama) {
    showToast("Nama pemesan wajib diisi.");
    return;
  }
  if (!tanggal) {
    showToast("Tanggal berkunjung wajib diisi.");
    return;
  }

  const beach = DATA_PANTAI[state.beachIndex];
  const booking = {
    beachIndex: state.beachIndex,
    tanggal: tanggal,
    nama: nama,
    dewasa: state.dewasa,
    anak: state.anak,
    parkir: state.parkir,
    ewallet: document.getElementById("input-ewallet").value,
    bookingCode: beach.kode + "-" + tanggal.replace(/-/g, "") + "-" + Math.floor(100 + Math.random() * 900)
  };

  try {
    localStorage.setItem(BOOKING_KEY, JSON.stringify(booking));
  } catch (err) {
    showToast("Gagal menyimpan pemesanan. Coba lagi.");
    return;
  }

  window.location.href = "bayar.html";
}

document.getElementById("booking-form").addEventListener("submit", handleCheckout);

document.getElementById("input-destinasi").addEventListener("change", function (e) {
  if (e.target.value === "") return;
  state.beachIndex = parseInt(e.target.value, 10) || 0;
  renderForm();
});

window.addEventListener("DOMContentLoaded", function () {
  document.getElementById("input-tanggal").value = todayISO();
  populateBeaches();
  renderForm();
});
