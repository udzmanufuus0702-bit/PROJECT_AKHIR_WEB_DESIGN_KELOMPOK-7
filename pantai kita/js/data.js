const DATA_PANTAI = [
  {
    kode: "KKP",
    nama_pantai: "Pantai Kukup",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; warung makan dan kafe; penginapan; toko oleh-oleh"
  },
  {
    kode: "SPJ",
    nama_pantai: "Pantai Sepanjang",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; warung makan; penginapan; area berkemah; area bermain pantai"
  },
  {
    kode: "KRK",
    nama_pantai: "Pantai Krakal",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; warung makan; penginapan; penyewaan payung dan tikar; area berselancar"
  },
  {
    kode: "SDR",
    nama_pantai: "Pantai Sadranan",
    jam_senin_jumat: "24 Jam (snorkeling 06.00–18.00 WIB)",
    jam_sabtu_minggu: "24 Jam (snorkeling 06.00–18.00 WIB)",
    jam_libur_nasional: "24 Jam (snorkeling mengikuti jadwal pengelola dan kondisi laut)",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar bilas; musala; gazebo; warung makan; penginapan; penyewaan alat snorkeling; penyewaan pelampung dan tenda"
  },
  {
    kode: "SLL",
    nama_pantai: "Pantai Slili",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; warung makan; penginapan; penyewaan alat snorkeling; toko suvenir"
  },
  {
    kode: "PKT",
    nama_pantai: "Pantai Pok Tunggal",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; warung makan; gazebo dan payung pantai; penyewaan tenda; area camping; penginapan"
  },
  {
    kode: "IDR",
    nama_pantai: "Pantai Indrayanti",
    jam_senin_jumat: "24 Jam (warung, kafe, penyewaan fasilitas sekitar 07.00–21.00 WIB)",
    jam_sabtu_minggu: "24 Jam (warung, kafe, penyewaan fasilitas sekitar 07.00–21.00 WIB)",
    jam_libur_nasional: "24 Jam (jam pelayanan fasilitas menyesuaikan kondisi dan jumlah pengunjung)",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; payung pantai; warung makan dan restoran; kafe; penginapan; spot foto"
  },
  {
    kode: "BRN",
    nama_pantai: "Pantai Baron",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; warung makan dan restoran; penginapan; tempat pelelangan ikan (TPI); toko oleh-oleh"
  },
  {
    kode: "DRN",
    nama_pantai: "Pantai Drini",
    jam_senin_jumat: "24 Jam (penyewaan kano mengikuti jam pelayanan pengelola)",
    jam_sabtu_minggu: "24 Jam (penyewaan kano mengikuti jam pelayanan pengelola)",
    jam_libur_nasional: "24 Jam (aktivitas air menyesuaikan kondisi laut)",
    tiket_dewasa_rp: 15000,
    tiket_anak_rp: 15000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Area parkir; toilet dan kamar mandi; musala; gazebo; warung makan; penginapan; area camping; penyewaan kano dan pelampung; penyewaan payung dan tikar; spot foto"
  },
  {
    kode: "KSR",
    nama_pantai: "Wisata Tanjung Kesirat (Pantai Kesirat)",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet; musala; warung makan dan minuman; area camping; area parkir; spot foto; area memancing tebing (rock fishing)"
  },
  {
    kode: "GSG",
    nama_pantai: "Pantai Gesing",
    jam_senin_jumat: "24 Jam (Gesing Wonderland 08.00–18.00 WIB)",
    jam_sabtu_minggu: "24 Jam (Gesing Wonderland 08.00–18.00 WIB)",
    jam_libur_nasional: "24 Jam (Gesing Wonderland 08.00–18.00 WIB)",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 2000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet dan kamar bilas; musala; warung seafood dan pasar ikan; gazebo dan gardu pandang; area parkir luas; wahana Gesing Wonderland; spot foto"
  },
  {
    kode: "NGB",
    nama_pantai: "Pantai Ngobaran",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet umum; musala; pura dan tempat ibadah kejawen; warung makan dan kios jajanan; toko suvenir; gazebo; penyewaan tikar; area parkir; shuttle/jeep lokal"
  },
  {
    kode: "JGN",
    nama_pantai: "Pantai Jogan",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 5000,
    tiket_anak_rp: 5000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet umum; musala; warung makan sederhana; gazebo dan gardu pandang; area parkir; wahana rappelling/canyoning (berbayar terpisah)"
  },
  {
    kode: "WDO",
    nama_pantai: "Pantai Wediombo",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 2000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet dan kamar bilas; musala; warung makan dan restoran seafood; area camping; penyewaan papan selancar; penyewaan alat snorkeling; area parkir luas"
  },
  {
    kode: "JWK",
    nama_pantai: "Pantai Jungwok",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 10000,
    fasilitas: "Toilet dan kamar bilas; musala; warung makan dan minuman; area camping dan penyewaan tenda; penyewaan payung dan tikar; Wi-Fi umum; area parkir motor dan mobil; tiket Jungwok Blue Ocean terpisah Rp30.000–Rp35.000"
  },
  {
    kode: "NLB",
    nama_pantai: "Pantai Nglambor",
    jam_senin_jumat: "24 Jam (snorkeling 07.00–17.00 WIB)",
    jam_sabtu_minggu: "24 Jam (snorkeling 07.00–17.00 WIB)",
    jam_libur_nasional: "24 Jam (snorkeling 07.00–17.00 WIB)",
    tiket_dewasa_rp: 5000,
    tiket_anak_rp: 5000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet dan kamar bilas; musala; warung makan dan minuman; penyewaan alat snorkeling; pemandu snorkeling; dokumentasi foto bawah air; jasa ojek menuju pantai; area parkir"
  },
  {
    kode: "NRH",
    nama_pantai: "Pantai Ngrenehan",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet dan kamar mandi; musala; warung makan dan restoran seafood; tempat pelelangan ikan (TPI); pasar ikan segar; toko oleh-oleh; area parkir"
  },
  {
    kode: "NYH",
    nama_pantai: "Pantai Nguyahan",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet dan kamar bilas; musala; warung makan dan kios jajanan; gazebo; penyewaan tikar dan payung pantai; area parkir; shuttle/jeep lokal"
  },
  {
    kode: "SNG",
    nama_pantai: "Pantai Siung",
    jam_senin_jumat: "24 Jam",
    jam_sabtu_minggu: "24 Jam",
    jam_libur_nasional: "24 Jam",
    tiket_dewasa_rp: 5000,
    tiket_anak_rp: 5000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet dan kamar mandi; musala; warung makan; penginapan sederhana/homestay; area camping; jalur panjat tebing (rock climbing); area parkir beraspal"
  },
  {
    kode: "TMG",
    nama_pantai: "Pantai Timang",
    jam_senin_jumat: "24 Jam (gondola dan jembatan gantung 08.00–17.00 WIB)",
    jam_sabtu_minggu: "24 Jam (gondola dan jembatan gantung 08.00–17.00 WIB)",
    jam_libur_nasional: "24 Jam (gondola dan jembatan gantung 08.00–17.00 WIB)",
    tiket_dewasa_rp: 8000,
    tiket_anak_rp: 8000,
    parkir_motor_rp: 3000,
    parkir_mobil_rp: 5000,
    fasilitas: "Toilet umum; musala; warung makan dan restoran lobster; gondola tradisional; jembatan gantung menuju Pulau Panjang; jasa ojek dan sewa jeep; area parkir; tiket gondola Rp150.000–Rp200.000 dan jembatan gantung Rp100.000 terpisah"
  }
];

const MAX_QUOTA = 50;

const BOOKING_KEY = "bookingTiketPantai";

const HOME_URL = "index.html";

function formatRupiah(num) {
  return "Rp " + num.toLocaleString("id-ID", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function formatShortRp(num) {
  return "Rp " + num.toLocaleString("id-ID");
}

function formatCompactRb(num) {
  if (num >= 1000 && num % 1000 === 0) {
    return "Rp " + (num / 1000) + "rb";
  }
  return formatShortRp(num);
}

function formatTanggalIndo(isoDate) {
  const bulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  const parts = (isoDate || "").split("-");
  if (parts.length !== 3) return isoDate || "-";
  return parseInt(parts[2], 10) + " " + bulan[parseInt(parts[1], 10) - 1] + " " + parts[0];
}

function showToast(msg) {
  const box = document.getElementById("toast-box");
  const text = document.getElementById("toast-msg");
  if (!box || !text) return;
  text.textContent = msg;
  box.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(function () {
    box.classList.remove("show");
  }, 2500);
}
