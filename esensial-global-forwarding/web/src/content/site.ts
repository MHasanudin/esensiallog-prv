/**
 * Copy dan data konten Esensial Global Forwarding.
 * Sumber kebenaran: 05-content-copy.md dan 01-brand-deck.md.
 *
 * Catatan development: angka operasional, testimoni, studi kasus, sertifikasi,
 * dan kontak di section lain tetap berlabel demo/placeholder sampai diverifikasi.
 */
export const copy = {
  heroEyebrow: "Freight forwarding · Udara · Laut · Darat",
  heroSubtitle:
    "Mitra freight forwarding end-to-end dari Indonesia ke pelabuhan dan bandara utama dunia. Quote all-in dalam 1×24 jam kerja, pelacakan per milestone, dan satu PIC dari pickup sampai kargo tiba.",
  serviceIntro:
    "Udara, laut, dan darat dikelola dalam satu sistem koordinasi. Harga all-in dirinci di depan, dokumen diperiksa sebelum kargo bergerak, dan update status masuk sebelum Anda bertanya.",
  controlIntro:
    "Satu layar untuk memantau setiap kiriman lintas moda. Lihat status per milestone, deteksi potensi keterlambatan lebih awal, dan hubungi langsung PIC yang bertanggung jawab.",
  processIntro:
    "Dari perhitungan biaya pertama sampai barang tiba di gudang tujuan. Empat tahapan terukur dengan satu PIC dan tanpa biaya kejutan di akhir.",
  networkIntro:
    "Kami menghubungkan eksportir, importir, dan distributor di Indonesia dengan koridor utama Asia Timur, Timur Tengah, Eropa, dan Amerika Utara. Rute dan moda disusun mengikuti karakter kargo serta target lead time Anda.",
  additionalIntro:
    "Kepabeanan, asuransi, pergudangan, hingga kargo proyek — ditangani oleh tim yang sama sejak tahap perencanaan.",
  faqIntro:
    "Pertanyaan yang paling sering muncul sebelum pengiriman. Masih ragu memilih FOB, CIF, atau kelengkapan dokumen ekspor-impor? Konsultasikan gratis dengan tim kami sebelum kirim.",
  quoteIntro:
    "Kirim detail rute dan kargo Anda sekarang. Tim kami membalas dengan quote all-in dalam 1×24 jam kerja, lengkap dengan rincian setiap komponen biaya.",
  footerAbout:
    "Esensial Global Forwarding adalah mitra logistik dan freight forwarding lintas benua melalui jalur laut, udara, dan darat — dengan kepastian biaya all-in, pelacakan per milestone, dan satu PIC untuk setiap pengiriman.",
  notFound:
    "Halaman yang Anda cari tidak ditemukan. Kembali ke beranda atau pantau posisi kiriman melalui halaman pelacakan.",
  trackingIntro:
    "Masukkan nomor referensi kiriman untuk melihat posisi terakhir, riwayat milestone, dan estimasi waktu tiba.",
  trackingDemoNotice: "Data di halaman ini adalah data demonstrasi.",
};

export const navigation = [
  { label: "Layanan", href: "/#layanan" },
  { label: "Control Tower", href: "/#control-tower" },
  { label: "Jaringan", href: "/#jaringan" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
];

export const services = [
  {
    index: "01 / OCEAN",
    title: "Esensial Ocean",
    description:
      "Pengiriman laut lintas benua dengan jadwal keberangkatan terukur dan kepastian ruang kontainer yang siap dilaporkan ke manajemen.",
    items: [
      "FCL (kontainer penuh) & LCL (konsolidasi terjadwal)",
      "Kontainer berpendingin (reefer) & kargo oversize (OOG)",
      "Pre-clearance dokumen sebelum kapal sandar",
    ],
    cta: "Hitung Rute Laut",
  },
  {
    index: "02 / AIR",
    title: "Esensial Air",
    description:
      "Jalur udara express, konsolidasi rutin, dan charter untuk pengiriman bernilai tinggi atau kargo yang tidak bisa menunggu.",
    items: [
      "Air express & konfirmasi ruang di hari yang sama",
      "Konsolidasi udara terjadwal untuk efisiensi biaya",
      "Penanganan kargo darurat (AOG) & komponen kritis",
    ],
    cta: "Hitung Jalur Udara",
  },
  {
    index: "03 / LAND",
    title: "Esensial Land",
    description:
      "Armada trucking, container haulage pabrik–pelabuhan, dan distribusi lintas batas dengan satu titik koordinasi sampai gudang tujuan.",
    items: [
      "Trucking pabrik–pelabuhan & container haulage",
      "Distribusi darat lintas negara (cross-border)",
      "Pengantaran door-to-door hingga gudang tujuan (POD)",
    ],
    cta: "Jadwalkan Armada Darat",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Quote All-In",
    description:
      "Kirim rute, moda, dan spesifikasi kargo. Rincian biaya all-in tanpa komponen tersembunyi dikirim dalam 1×24 jam kerja.",
  },
  {
    number: "02",
    title: "Booking & Pre-Clearance",
    description:
      "Setelah quote disetujui, satu PIC mengambil alih: jadwal keberangkatan dikunci dan dokumen diperiksa di awal.",
  },
  {
    number: "03",
    title: "Transit & Milestone",
    description:
      "Pantau posisi kargo per milestone — booked, departed, arrived, cleared, delivered — dengan update proaktif dari PIC.",
  },
  {
    number: "04",
    title: "Clearance & Delivered",
    description:
      "Proses bea cukai tuntas, kargo tiba di gudang tujuan, serta POD dan dokumen penutup diserahkan dalam satu paket rapi.",
  },
];

export const additionalServices = [
  {
    title: "Bea Cukai & PPJK",
    description:
      "Pemeriksaan HS code, perizinan, dan dokumen kepabeanan sejak sebelum barang berangkat agar tidak tertahan di pelabuhan.",
  },
  {
    title: "Asuransi Kargo All-Risk",
    description:
      "Perlindungan menyeluruh terhadap risiko perjalanan dengan nilai pertanggungan dan premi yang tercantum jelas di quote.",
  },
  {
    title: "Pergudangan & Konsolidasi",
    description:
      "Penyimpanan sementara, stuffing, palletizing, dan konsolidasi muatan dengan pencatatan inventaris yang terpantau.",
  },
  {
    title: "Project Cargo & Heavy Lift",
    description:
      "Perencanaan rute, perizinan khusus, dan pengawalan teknis untuk mesin industri serta kargo berdimensi besar.",
  },
];

export const faqs = [
  {
    question: "Apa bedanya pengiriman FOB dan CIF?",
    answer:
      "Pada skema FOB, tanggung jawab biaya pengapalan utama dan asuransi beralih ke pembeli setelah kargo melewati pagar kapal di pelabuhan muat. Pada CIF, penjual menanggung biaya freight dan asuransi dasar sampai pelabuhan tujuan. Tim kami membantu membandingkan keduanya sebelum Anda memilih — konsultasi incoterms gratis.",
  },
  {
    question: "Berapa lama quote all-in diterbitkan?",
    answer:
      "Maksimal 1×24 jam kerja sejak detail rute dan spesifikasi kargo kami terima. Setiap quote merinci komponen freight, clearance, trucking, serta handling di depan sehingga tidak ada tagihan tambahan tanpa persetujuan tertulis.",
  },
  {
    question: "Dokumen apa saja yang perlu disiapkan untuk ekspor atau impor?",
    answer:
      "Secara umum meliputi Commercial Invoice, Packing List, dan dokumen pendukung sesuai komoditas (seperti Certificate of Origin, Phytosanitary, atau MSDS). Sejak tahap booking, PIC kami mengirimkan checklist lengkap dan melakukan pre-clearance sebelum kargo diberangkatkan.",
  },
  {
    question: "Apakah asuransi kargo wajib diambil?",
    answer:
      "Secara regulasi tidak selalu wajib, namun sangat kami rekomendasikan untuk pengiriman lintas pulau maupun lintas benua. Opsi asuransi kargo all-risk dapat langsung dimasukkan ke dalam quote awal agar biayanya transparan sejak awal.",
  },
  {
    question: "Bagaimana jika terjadi perubahan jadwal kapal atau penerbangan?",
    answer:
      "Jika terdapat indikasi roll-over, kongesti pelabuhan, atau penyesuaian jadwal maskapai, PIC kami mengabari Anda lebih awal beserta penyebab dan opsi rute alternatifnya — bukan sekadar status 'masih dalam proses'.",
  },
];
