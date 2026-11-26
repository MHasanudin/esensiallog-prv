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
    "Freight forwarding end-to-end dari Indonesia ke seluruh dunia. Quote all-in dalam 1×24 jam, tracking per milestone, satu PIC dari pickup sampai tiba.",
  serviceIntro:
    "Udara, laut, dan darat dalam satu sistem. Satu titik koordinasi, harga all-in di depan, dan update yang datang sebelum kamu tanya.",
  controlIntro:
    "Satu layar untuk setiap kiriman. Lihat status per milestone, tangkap tanda-tanda keterlambatan lebih awal, dan langsung menghubungi PIC yang bertanggung jawab.",
  processIntro:
    "Dari quote pertama sampai barang di gudang. Empat langkah, satu PIC, tanpa biaya kejutan.",
  networkIntro:
    "Kami menghubungkan Indonesia dengan dunia lewat udara, laut, dan darat. Rute disusun sesuai kargo, bukan kargo yang dipaksa masuk rute.",
  additionalIntro:
    "Dokumen, asuransi, gudang, dan proyek khusus — diurus oleh tim yang sama sejak awal.",
  faqIntro:
    "Pertanyaan yang paling sering muncul sebelum kirim. Kalau belum ada jawabannya, tanya PIC kami langsung.",
  quoteIntro:
    "Kirim detail kargo sekarang. Quote all-in kami kirim dalam 1×24 jam kerja, dengan rincian setiap komponen biaya.",
  footerAbout:
    "Esensial Global Forwarding menghubungkan Indonesia dengan dunia lewat udara, laut, dan darat. Satu PIC, harga pasti, dan status kiriman yang bisa kamu pantau.",
  notFound:
    "Halaman yang kamu cari tidak ada. Kembali ke beranda atau lacak kirimanmu lewat halaman tracking.",
  trackingIntro:
    "Masukkan nomor kiriman untuk melihat posisi terakhir, milestone, dan estimasi tiba.",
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
      "Pengiriman laut FCL, LCL, reefer, dan heavy lift dengan jadwal yang bisa kamu laporkan ke manajemen.",
    items: ["FCL & LCL", "Reefer & OOG", "Pre-clearance dokumen"],
  },
  {
    index: "02 / AIR",
    title: "Esensial Air",
    description:
      "Jalur udara express, konsolidasi, dan charter untuk kargo yang tidak bisa menunggu.",
    items: ["Express & same-day booking", "Consolidated cargo", "AOG / kargo urgent"],
  },
  {
    index: "03 / LAND",
    title: "Esensial Land",
    description:
      "Trucking, haulage kontainer, dan pengiriman cross-border dengan satu PIC sampai tujuan.",
    items: ["Trucking & haulage", "Cross-border", "Door-to-door"],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Quote",
    description:
      "Kirim rute, mode, dan detail kargo. Quote all-in dengan rincian biaya sampai dalam 1×24 jam kerja.",
  },
  {
    number: "02",
    title: "Booking",
    description:
      "Setelah disetujui, satu PIC mengambil alih: dokumen dicek di depan, jadwal dikunci.",
  },
  {
    number: "03",
    title: "Transit",
    description:
      "Pantau status per milestone — booked, departed, arrived, cleared, delivered — tanpa perlu bertanya.",
  },
  {
    number: "04",
    title: "Delivered",
    description:
      "Barang tiba, POD dikirim, dan dokumen penutup diserahkan dalam satu paket.",
  },
];

export const additionalServices = [
  {
    title: "Bea Cukai & PPJK",
    description: "Dokumen dicek sebelum barang jalan, bukan saat sudah di pelabuhan.",
  },
  {
    title: "Asuransi Kargo",
    description:
      "Perlindungan all-risk dengan nilai pertanggungan yang tertulis jelas di quote.",
  },
  {
    title: "Pergudangan",
    description:
      "Penyimpanan dan konsolidasi dengan inventaris yang bisa kamu pantau.",
  },
  {
    title: "Project Cargo",
    description:
      "Penanganan kargo besar dan kompleks dengan tim khusus dari pickup sampai POD.",
  },
];

export const faqs = [
  {
    question: "Apa bedanya FOB dan CIF?",
    answer:
      "FOB membuat kamu bertanggung jawab atas biaya setelah barang di atas kapal; CIF mencakup freight dan asuransi sampai pelabuhan tujuan. Kami bantu perjelas mana yang masuk quote sebelum kamu memilih — konsultasi incoterms gratis.",
  },
  {
    question: "Berapa lama quote all-in sampai?",
    answer:
      "Maksimal 1×24 jam kerja sejak detail kargo lengkap diterima. Quote sudah memuat rincian clearance, trucking, dan handling, jadi tidak ada biaya yang muncul belakangan tanpa persetujuan tertulis.",
  },
  {
    question: "Dokumen apa yang perlu disiapkan?",
    answer:
      "Untuk ekspor: invoice, packing list, dan dokumen pendukung sesuai komoditas. PIC kami kirim daftar lengkapnya sejak booking, lalu memeriksanya sebelum barang berangkat — itu yang kami sebut pre-clearance.",
  },
  {
    question: "Apakah asuransi kargo wajib?",
    answer:
      "Tidak wajib, tapi kami menyarankannya untuk hampir semua kiriman. Opsi all-risk bisa dimasukkan ke quote sejak awal sehingga nilainya tidak berubah di tengah perjalanan.",
  },
  {
    question: "Bagaimana kalau kiriman terlambat?",
    answer:
      "Kami kabari lebih awal begitu ada tanda keterlambatan, lengkap dengan penyebab dan opsi penanganannya. Kamu tidak akan menerima kabar 'masih proses' tanpa detail.",
  },
];
