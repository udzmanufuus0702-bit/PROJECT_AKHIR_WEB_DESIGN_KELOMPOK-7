function loadBooking() {
  try {
    const raw = localStorage.getItem(BOOKING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function drawQRCode(payload) {
  const canvas = document.getElementById("qr-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const size = canvas.width;
  const cells = 21;
  const cellSize = size / cells;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  let hash = 0;
  for (let i = 0; i < payload.length; i++) {
    hash = (hash * 31 + payload.charCodeAt(i)) >>> 0;
  }

  const isFinder = function (r, c) {
    return (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);
  };

  ctx.fillStyle = "#1e7b74";
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isFinder(r, c)) continue;
      const bit = ((hash >> ((r * cells + c) % 24)) ^ (r * 7 + c * 13)) & 1;
      if (bit === 1) {
        ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
      }
    }
  }

  const drawFinder = function (sr, sc) {
    ctx.fillStyle = "#1e7b74";
    ctx.fillRect(sc * cellSize, sr * cellSize, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect((sc + 1) * cellSize, (sr + 1) * cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = "#1e7b74";
    ctx.fillRect((sc + 2) * cellSize, (sr + 2) * cellSize, 3 * cellSize, 3 * cellSize);
  };

  drawFinder(0, 0);
  drawFinder(0, cells - 7);
  drawFinder(cells - 7, 0);
}

function renderTicket(booking) {
  const beach = DATA_PANTAI[booking.beachIndex];
  if (!beach) return false;

  const totalPengunjung = booking.dewasa + booking.anak;
  const sisaKuota = Math.min(MAX_QUOTA, Math.max(0, MAX_QUOTA - totalPengunjung));

  const subtotalDewasa = booking.dewasa * beach.tiket_dewasa_rp;
  const subtotalAnak = booking.anak * beach.tiket_anak_rp;

  let biayaParkir = 0;
  let namaParkir = "Tanpa Parkir";
  if (booking.parkir === "motor") {
    biayaParkir = beach.parkir_motor_rp;
    namaParkir = "Motor";
  } else if (booking.parkir === "mobil") {
    biayaParkir = beach.parkir_mobil_rp;
    namaParkir = "Mobil";
  }

  const totalBayar = subtotalDewasa + subtotalAnak + biayaParkir;

  document.getElementById("ticket-status-text").textContent = "LUNAS (" + booking.ewallet + ")";
  document.getElementById("ticket-booking-code").textContent = booking.bookingCode;
  document.getElementById("ticket-beach-name").textContent = beach.nama_pantai;
  document.getElementById("ticket-jam-weekday").textContent = beach.jam_senin_jumat;
  document.getElementById("ticket-jam-weekend").textContent = beach.jam_sabtu_minggu;
  document.getElementById("ticket-jam-holiday").textContent = beach.jam_libur_nasional;

  const facilityContainer = document.getElementById("ticket-facilities");
  facilityContainer.innerHTML = "";
  beach.fasilitas.split(";").forEach(function (item) {
    const clean = item.trim();
    if (!clean) return;
    const tag = document.createElement("span");
    tag.className = "facility-tag";
    tag.textContent = clean;
    facilityContainer.appendChild(tag);
  });

  document.getElementById("ticket-date").textContent = formatTanggalIndo(booking.tanggal);
  document.getElementById("ticket-name").textContent = booking.nama;
  document.getElementById("ticket-visitors").textContent = booking.dewasa + " Dewasa, " + booking.anak + " Anak-anak";
  document.getElementById("ticket-parking-pay").textContent = namaParkir + " • " + booking.ewallet;

  document.getElementById("ticket-adult-label").textContent = "Tiket Dewasa x " + booking.dewasa;
  document.getElementById("ticket-adult-val").textContent = formatRupiah(subtotalDewasa);
  document.getElementById("ticket-child-label").textContent = "Tiket Anak-anak x " + booking.anak;
  document.getElementById("ticket-child-val").textContent = formatRupiah(subtotalAnak);
  document.getElementById("ticket-parking-label").textContent = "Biaya Parkir (" + namaParkir + ")";
  document.getElementById("ticket-parking-val").textContent = formatRupiah(biayaParkir);
  document.getElementById("ticket-total-val").textContent = formatRupiah(totalBayar);

  document.getElementById("qr-gate-title").textContent = "Pos Retribusi " + beach.nama_pantai;
  document.getElementById("ticket-quota-badge").textContent = "Kuota Tersisa " + sisaKuota + " dari " + MAX_QUOTA;

  drawQRCode(booking.bookingCode + "|" + beach.nama_pantai + "|" + booking.nama + "|" + totalBayar);
  return true;
}

function copyBookingCode() {
  const code = document.getElementById("ticket-booking-code").textContent.trim();
  const temp = document.createElement("textarea");
  temp.value = code;
  document.body.appendChild(temp);
  temp.select();
  try {
    document.execCommand("copy");
    const btn = document.getElementById("copy-code-btn");
    btn.textContent = "Tersalin!";
    setTimeout(function () { btn.textContent = "Salin"; }, 1500);
    showToast("Kode " + code + " disalin!");
  } catch (err) {
    showToast("Gagal menyalin kode.");
  }
  document.body.removeChild(temp);
}

window.addEventListener("DOMContentLoaded", function () {
  const booking = loadBooking();
  const ticket = document.getElementById("e-ticket-section");
  const empty = document.getElementById("empty-state");

  let berhasil = false;
  try {
    berhasil = !!(booking && renderTicket(booking));
  } catch (err) {
    console.error("Gagal menampilkan tiket:", err);
  }

  if (berhasil) {
    empty.classList.add("is-hidden");
    ticket.classList.remove("is-hidden");
    ticket.classList.add("ticket-highlight");
    showToast("E-Ticket berhasil diterbitkan!");
  } else {
    empty.classList.remove("is-hidden");
  }
});
