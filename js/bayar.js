const TIKET_URL = "tiket.html";
const DELAY_DETIK = 3;

function loadBooking() {
  try {
    const raw = localStorage.getItem(BOOKING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function hitungTotal(booking, beach) {
  let parkir = 0;
  if (booking.parkir === "motor") parkir = beach.parkir_motor_rp;
  else if (booking.parkir === "mobil") parkir = beach.parkir_mobil_rp;
  return booking.dewasa * beach.tiket_dewasa_rp + booking.anak * beach.tiket_anak_rp + parkir;
}

function formatBatas(ms) {
  const d = new Date(ms);
  const tgl = d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const jam = String(d.getHours()).padStart(2, "0") + "." + String(d.getMinutes()).padStart(2, "0");
  return tgl + ", pukul " + jam;
}

function ambilBatas(booking) {
  if (!booking.expiredAt) {
    booking.expiredAt = Date.now() + 24 * 60 * 60 * 1000;
    try { localStorage.setItem(BOOKING_KEY, JSON.stringify(booking)); } catch (err) {}
  }
  return booking.expiredAt;
}

function copyPayCode() {
  const code = document.getElementById("pay-code").textContent.trim();
  const temp = document.createElement("textarea");
  temp.value = code;
  document.body.appendChild(temp);
  temp.select();
  try { document.execCommand("copy"); } catch (err) {}
  document.body.removeChild(temp);
  const btn = document.getElementById("copy-code-btn");
  btn.textContent = "Tersalin!";
  setTimeout(function () { btn.textContent = "Salin"; }, 1500);
}

window.addEventListener("DOMContentLoaded", function () {
  const booking = loadBooking();
  const beach = booking ? DATA_PANTAI[booking.beachIndex] : null;

  if (!booking || !beach) {
    document.getElementById("empty-state").classList.remove("is-hidden");
    return;
  }

  document.getElementById("pay-section").classList.remove("is-hidden");
  document.getElementById("pay-code").textContent = booking.bookingCode;
  document.getElementById("pay-beach").textContent = beach.nama_pantai;
  document.getElementById("pay-name").textContent = booking.nama;
  document.getElementById("pay-method").textContent = booking.ewallet;
  document.getElementById("pay-total").textContent = formatRupiah(hitungTotal(booking, beach));

  document.getElementById("pay-expire-date").textContent = formatBatas(ambilBatas(booking));

  let sisa = DELAY_DETIK;
  const countEl = document.getElementById("pay-count");
  const timer = setInterval(function () {
    sisa -= 1;
    countEl.textContent = sisa;
    if (sisa <= 0) {
      clearInterval(timer);
      window.location.href = TIKET_URL;
    }
  }, 1000);
});
