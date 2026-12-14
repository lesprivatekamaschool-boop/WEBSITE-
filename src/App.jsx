import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  GraduationCap,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Lock,
  Clock,
  Upload,
  ShieldCheck,
  Sparkles,
  Award,
  BookOpen,
  AlertCircle,
  Flag,
  Zap,
  RotateCcw,
  Search,
  MapPin,
  Building2,
  Target,
  CreditCard,
  Check,
  X,
  FileCheck2,
  BarChart3,
  Eye
} from "lucide-react";

const SOAL_PU = [
  {
    id: "PU-1",
    subtes: "PU",
    nomor: 1,
    pertanyaan: "Apabila tidak pernah menang dalam kompetisi tingkat daerah, atlet tidak boleh ikut audisi untuk pertandingan nasional. Hal ini berlaku bagi atlet badminton. Manakah simpulan berikut yang BENAR?",
    opsi: [
      "Atlet badminton diharapkan menang dalam kompetisi daerah agar dapat mengikuti kegiatan audisi nasional.",
      "Semua atlet boleh ikut audisi untuk pertandingan nasional jika pernah menang dalam kompetisi daerah.",
      "Para atlet boleh ikut audisi untuk pertandingan nasional meski tidak pernah menang di kompetisi daerah.",
      "Semua atlet pernah menang dalam kegiatan kompetisi di tingkat daerah, kecuali para pemain badminton.",
      "Atlet badminton tidak boleh mengikuti audisi pertandingan nasional jika tidak pernah menang di kompetisi daerah."
    ],
    kunci: 4,
    pembahasan: "Aturan umum berlaku untuk seluruh atlet, termasuk atlet badminton. Karena syarat negatifnya adalah 'tidak pernah menang tingkat daerah → tidak boleh ikut audisi nasional', maka simpulan yang tepat untuk atlet badminton adalah E."
  },
  {
    id: "PU-2",
    subtes: "PU",
    nomor: 2,
    pertanyaan: "Siswa Sekolah JKH yang menjadi juara nasional paduan suara mampu membuat lagu. Sebagian dari mereka juga mampu bermain teater musikal lebih baik dari siswa sekolah lain.\n\nBerdasarkan informasi di atas, manakah simpulan yang PALING TEPAT?",
    opsi: [
      "Semua siswa Sekolah JKH yang menjadi juara nasional lomba paduan suara mampu bermain teater musikal.",
      "Sebagian siswa yang kurang mahir dalam bermain teater bukan merupakan siswa dari Sekolah JKH.",
      "Siswa Sekolah JKH yang memenangkan juara nasional lomba paduan suara mampu membuat lagu dan bermain teater.",
      "Beberapa siswa Sekolah JKH mampu membuat lagu, tetapi tidak bisa membuat teater musikal.",
      "Beberapa siswa Sekolah JKH yang dapat membuat lagu juga dapat bermain teater musikal lebih baik dari sekolah lain."
    ],
    kunci: 4,
    pembahasan: "Semua juara nasional paduan suara Sekolah JKH mampu membuat lagu, dan sebagian dari mereka mampu bermain teater musikal lebih baik dari sekolah lain. Jadi, beberapa siswa yang bisa membuat lagu juga bisa bermain teater musikal lebih baik."
  },
  {
    id: "PU-3",
    subtes: "PU",
    nomor: 3,
    pertanyaan: "Pada akhir pekan, SR akan menemani ibu arisan atau mengantar kakak bertemu temannya. Adiknya mengajaknya mengunjungi pameran buku. Karena lokasi pameran terlalu jauh, keduanya tidak jadi pergi ke pameran buku. Apa yang PALING MUNGKIN dilakukan SR pada akhir pekan?",
    opsi: [
      "Menemani ibu arisan dan mengantar kakak bertemu temannya.",
      "Menikmati akhir minggu dengan bersantai bersama keluarga di rumah.",
      "Menemani ibu arisan atau mengantar kakak bertemu temannya.",
      "Menemani ibu arisan, tetapi tidak mengantar kakak bertemu temannya.",
      "Mengantar kakak bertemu temannya, tetapi tidak menemani ibu arisan."
    ],
    kunci: 2,
    pembahasan: "Rencana awal SR adalah menemani ibu arisan ATAU mengantar kakak bertemu temannya. Karena rencana tambahan ke pameran buku batal, SR tetap menjalankan salah satu dari rencana awalnya (disjungsi 'atau')."
  },
  {
    id: "PU-4",
    subtes: "PU",
    nomor: 4,
    pertanyaan: "Ketika festival seni tradisional diadakan di Pulau ABC, jumlah wisatawan meningkat dibandingkan ketika kegiatan tersebut tidak dilakukan. Hal serupa terjadi ketika pameran lukisan diadakan di Pulau ABC. Namun, ketika Pulau ABC mengadakan perayaan adat daerah, jumlah wisatawan yang datang tidak mengalami peningkatan. Berdasarkan informasi di atas manakah dari pernyataan berikut yang PALING MUNGKIN BENAR?",
    opsi: [
      "Meskipun pameran lukisan diadakan di pulau lain, jumlah kunjungan wisatawan ke Pulau ABC tetap meningkat.",
      "Jumlah wisatawan akan mengalami penurunan ketika tidak diadakan kegiatan pameran lukisan di Pulau ABC.",
      "Mengadakan festival seni tradisional atau pameran lukisan di pulau lain akan menurunkan jumlah wisatawan di Pulau ABC.",
      "Mengadakan perayaan adat meningkatkan jumlah wisatawan dibandingkan dengan tidak mengadakannya.",
      "Mengadakan festival seni tradisional atau pameran lukisan di Pulau ABC meningkatkan jumlah kunjungan wisatawan."
    ],
    kunci: 4,
    pembahasan: "Teks menyatakan secara eksplisit bahwa baik festival seni tradisional maupun pameran lukisan di Pulau ABC meningkatkan jumlah wisatawan dibandingkan saat tidak diadakan."
  },
  {
    id: "PU-5",
    subtes: "PU",
    nomor: 5,
    pertanyaan: "Banyaknya rumah kosong yang terbengkalai di suatu kampung menyebabkan rumah ditumbuhi tanaman liar. Banyaknya tanaman liar menyebabkan munculnya banyak nyamuk. Meskipun pengurus kampung telah melakukan sosialisasi pola hidup sehat, angka penyakit malaria tidak menurun karena banyaknya nyamuk di kampung tersebut.\n\nBerdasarkan informasi di atas, manakah pernyataan di bawah ini yang BENAR?",
    opsi: [
      "Meningkatnya kasus malaria disebabkan oleh banyaknya rumah kosong terbengkalai.",
      "Lebatnya tanaman liar disebabkan kurang tepatnya sosialisasi pola hidup sehat oleh pengurus kampung.",
      "Banyaknya nyamuk menyebabkan pengurus kampung melakukan sosialisasi pola hidup sehat.",
      "Adanya sosialisasi pola hidup sehat menjadikan banyak rumah kosong terbengkalai.",
      "Banyaknya nyamuk di kampung tersebut disebabkan oleh banyaknya rumah terbengkalai."
    ],
    kunci: 4,
    pembahasan: "Rantai sebab-akibat langsung dalam teks: rumah kosong terbengkalai → tanaman liar → banyak nyamuk. Dengan silogisme kausal, banyaknya rumah terbengkalai menyebabkan banyaknya nyamuk."
  },
  {
    id: "PU-6",
    subtes: "PU",
    nomor: 6,
    pertanyaan: "Listrik banyak digunakan orang untuk mendapatkan pencahayaan di dalam ruangan. Selain itu, listrik juga menjadi sarana untuk menggerakkan mesin di pabrik. Namun, penggunaan listrik yang berlebihan dapat menyebabkan dampak negatif bagi diri sendiri dan lingkungan. Penggunaan listrik yang berlebihan dapat membebani anggaran rumah tangga dan meningkatkan polusi udara.\n\nBerdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI SALAH?",
    opsi: [
      "Polusi udara meningkat karena penggunaan listrik yang berlebihan.",
      "Anggaran rumah tangga meningkat karena penggunaan listrik.",
      "Listrik dapat menyebabkan orang dapat mengatur suhu ruangan.",
      "Pengguna peralatan elektronik mungkin tidak menggunakan listrik.",
      "Penggunaan listrik berlebihan tidak menyebabkan polusi udara dan air."
    ],
    kunci: 4,
    pembahasan: "Teks secara tegas menyatakan bahwa penggunaan listrik yang berlebihan meningkatkan polusi udara. Maka pernyataan bahwa hal tersebut 'tidak menyebabkan polusi udara dan air' pasti salah."
  },
  {
    id: "PU-7",
    subtes: "PU",
    nomor: 7,
    pertanyaan: "Saat ini hanya ada beberapa penjual asongan di stasiun kota karena stasiun kota sepi penumpang. Biasanya, jika jam kantor selesai, stasiun kota ramai dipenuhi penumpang.\n\nBerdasarkan pernyataan di atas, manakah simpulan yang BENAR?",
    opsi: [
      "Saat ini waktunya jam kantor selesai.",
      "Saat ini stasiun kota ramai oleh penumpang.",
      "Saat ini bukan waktunya jam kantor selesai.",
      "Saat ini stasiun kota ramai dengan pedagang asongan.",
      "Saat ini banyak penumpang kereta di stasiun kota."
    ],
    kunci: 2,
    pembahasan: "Dengan modus tollens: jika jam kantor selesai → stasiun ramai penumpang. Fakta saat ini: stasiun sepi penumpang. Kesimpulan: saat ini bukan waktunya jam kantor selesai."
  },
  {
    id: "PU-8",
    subtes: "PU",
    nomor: 8,
    pertanyaan: "Siswa X menjuarai olimpiade matematika berkat dukungan keluarga dan dorongan dalam dirinya. Adanya dorongan dalam diri terlihat dari pengurangan waktu bermain dan intensitas mengikuti bimbingan di luar kelas. Selain itu, dukungan keluarga menyebabkan siswa lebih percaya diri yang ditunjukkan oleh sikapnya yang tenang saat menghadapi lomba dan optimis saat mengikuti kejuaraan.\n\nJika siswa X merasa optimis saat mengikuti kejuaraan, manakah kesimpulan di bawah ini yang PALING MUNGKIN BENAR?",
    opsi: [
      "Keluarganya memberikan dukungan penuh kepada siswa tersebut.",
      "Siswa tersebut secara konsisten mengurangi waktu bermainnya.",
      "Siswa X memiliki dorongan yang sangat kuat untuk menjadi juara.",
      "Siswa tersebut mengikuti bimbingan belajar dengan konsentrasi yang tinggi.",
      "Siswa tersebut sering menjuarai perlombaan olimpiade matematika."
    ],
    kunci: 0,
    pembahasan: "Sikap optimis saat mengikuti kejuaraan adalah indikator dari rasa percaya diri yang disebabkan oleh dukungan keluarga."
  },
  {
    id: "PU-9",
    subtes: "PU",
    nomor: 9,
    pertanyaan: "Taman bermain yang selalu ramai dihibahkan kepada warga setempat untuk dikelola guna menambah pemasukan bagi warga. Setelah dikelola selama satu tahun, jumlah pengunjung menurun dan banyak penjual makanan ringan yang tutup.\n\nManakah pernyataan yang PALING MUNGKIN menjelaskan perbedaan kedua kondisi tersebut?",
    opsi: [
      "Warga setempat tidak melakukan penggantian fasilitas bermain yang sudah rusak.",
      "Setelah dikelola warga, tidak dilakukan perbaikan layanan pada taman bermain.",
      "Taman bermain sering digunakan untuk kegiatan lain yang dapat merusak fasilitas.",
      "Pada awal warga mengelola taman tersebut, taman bermain dirawat secara berkala.",
      "Taman tersebut tidak pernah mendapatkan pengarahan dari dinas pariwisata setempat."
    ],
    kunci: 0,
    pembahasan: "Penurunan pengunjung yang drastis pada taman bermain paling logis disebabkan oleh fasilitas bermain yang rusak namun tidak diganti oleh pengelola baru."
  },
  {
    id: "PU-10",
    subtes: "PU",
    nomor: 10,
    pertanyaan: "Apabila tidak ditanam dalam pot berlubang, akar tanaman akan mudah membusuk. Fenomena tersebut terjadi pada tanaman P. Manakah simpulan berikut yang benar?",
    opsi: [
      "Tanaman P dapat ditanam dalam pot berlubang agar tidak mudah membusuk.",
      "Semua akar tanaman akan tumbuh baik jika ditanam dalam pot berlubang.",
      "Sebagian tanaman sebaiknya ditanam dalam pot berlubang, kecuali tanaman P.",
      "Akar tanaman P akan mudah membusuk jika tidak ditanam dalam pot berlubang.",
      "Akar akan tumbuh dengan baik meski tanaman tidak ditanam dalam pot berlubang."
    ],
    kunci: 3,
    pembahasan: "Karena aturan umum berlaku untuk tanaman P, maka akar tanaman P juga akan mudah membusuk apabila tidak ditanam dalam pot berlubang."
  },
  {
    id: "PU-11",
    subtes: "PU",
    nomor: 11,
    pertanyaan: "Pedagang Pasar SKY yang terdaftar dalam paguyuban UMKM menjual makanan. Sebagian dari mereka juga berjualan minuman herbal lebih bervariasi dibandingkan penjual lain. Berdasarkan informasi di atas, manakah simpulan yang tepat?",
    opsi: [
      "Sebagian pedagang yang tidak menjual minuman herbal bukan merupakan bagian dari pedagang Pasar SKY.",
      "Semua pedagang Pasar SKY yang terdaftar di paguyuban UMKM menjual minuman herbal yang lebih bervariasi.",
      "Beberapa pedagang Pasar SKY yang berjualan makanan dan minuman herbal yang lebih bervariasi dari penjual lain.",
      "Beberapa pedagang Pasar SKY berjualan makanan yang lebih bervariasi dari penjual lain, tetapi tidak menjual minuman herbal.",
      "Pedagang Pasar SKY yang terdaftar dalam paguyuban UMKM berjualan makanan dan minuman herbal."
    ],
    kunci: 2,
    pembahasan: "Seluruh anggota paguyuban UMKM Pasar SKY menjual makanan, dan sebagian ('beberapa') dari mereka juga menjual minuman herbal lebih bervariasi."
  },
  {
    id: "PU-12",
    subtes: "PU",
    nomor: 12,
    pertanyaan: "Untuk memenuhi kebutuhan bulanan, X akan berbelanja di swalayan dekat rumah atau berbelanja melalui internet. Teman X menawarkan pergi bersama ke pusat grosir yang terkenal murah. Karena lokasinya di luar kota, X menolak tawaran tersebut. Apa yang paling mungkin dilakukan X untuk memenuhi kebutuhan bulanannya?",
    opsi: [
      "Berbelanja di swalayan dekat rumah dan berbelanja melalui internet.",
      "Berbelanja di swalayan dekat rumah atau berbelanja melalui internet.",
      "Pergi berbelanja di pusat grosir yang lokasinya paling dekat dengan rumahnya.",
      "Berbelanja di swalayan dekat rumah, tetapi tidak berbelanja melalui internet.",
      "Berbelanja melalui internet, tetapi tidak berbelanja di swalayan dekat rumah."
    ],
    kunci: 1,
    pembahasan: "Karena tawaran ke pusat grosir ditolak, X kembali pada dua pilihan awalnya: berbelanja di swalayan dekat rumah atau melalui internet."
  },
  {
    id: "PU-13",
    subtes: "PU",
    nomor: 13,
    pertanyaan: "Ketika Desa XYZ melakukan gotong royong, intensitas interaksi antarwarga meningkat dibandingkan ketika kegiatan tersebut tidak dilakukan. Hal serupa terjadi ketika Desa XYZ melakukan kegiatan olahraga bersama. Namun, ketika Desa XYZ mengadakan festival musik, intensitas interaksi antarwarganya tidak berbeda dengan ketika hal tersebut tidak dilakukan. Berdasarkan informasi di atas, manakah dari pernyataan berikut yang PALING MUNGKIN BENAR?",
    opsi: [
      "Intensitas interaksi antarwarga di Desa XYZ akan menurun ketika kegiatan gotong royong tidak dilakukan.",
      "Kegiatan gotong royong atau olahraga bersama meningkatkan intensitas interaksi antarwarga Desa XYZ.",
      "Penyelenggaraan kegiatan festival musik di desa lain menurunkan intensitas interaksi antarwarga di Desa XYZ.",
      "Mengadakan festival musik meningkatkan intensitas interaksi antarwarga Desa XYZ dibandingkan ketika tidak dilakukan.",
      "Meskipun kegiatan olahraga bersama dilakukan di desa lain, intensitas interaksi warga Desa XYZ tetap meningkat."
    ],
    kunci: 1,
    pembahasan: "Gotong royong dan olahraga bersama di Desa XYZ sama-sama terbukti meningkatkan intensitas interaksi antarwarga."
  },
  {
    id: "PU-14",
    subtes: "PU",
    nomor: 14,
    pertanyaan: "Stres yang dialami pekerja menyebabkan mereka sering mendengarkan lagu dangdut. Seringnya mendengarkan lagu dangdut menyebabkan pekerja sering berjoget. Meskipun atasan mereka telah mengurangi beban tugas pekerja, tetap saja banyak tugas yang tidak selesai karena pekerja sering berjoget. Berdasarkan informasi di atas, manakah pernyataan di bawah ini yang BENAR?",
    opsi: [
      "Berkurangnya beban tugas pekerja menyebabkan mereka merasa stres.",
      "Seringnya pekerja berjoget menyebabkan atasan mengurangi beban kerja.",
      "Seringnya lagu dangdut diputar disebabkan berkurangnya tugas para pekerja.",
      "Pekerja menjadi sering berjoget karena mereka mengalami stres akibat beban kerja.",
      "Selesainya pekerjaan disebabkan banyak pekerja yang mengalami stres."
    ],
    kunci: 3,
    pembahasan: "Rantai kausalitas: stres pekerja → sering mendengarkan lagu dangdut → sering berjoget. Jadi pekerja sering berjoget berawal dari stres."
  },
  {
    id: "PU-15",
    subtes: "PU",
    nomor: 15,
    pertanyaan: "Daging sapi banyak dikonsumsi untuk menambah asupan protein hewani dalam tubuh. Selain itu, daging sapi juga menyediakan energi yang dibutuhkan untuk aktivitas sehari-hari. Namun, konsumsi daging sapi yang berlebihan dapat menyebabkan dampak negatif bagi kesehatan tubuh dan pengeluaran keuangan. Konsumsi daging sapi yang berlebihan dapat meningkatkan kadar kolesterol dalam darah dan menambah biaya makan. Berdasarkan informasi tersebut, manakah pernyataan berikut yang PASTI SALAH?",
    opsi: [
      "Biaya makan seseorang meningkat karena mengonsumsi daging.",
      "Daging sapi tidak menyebabkan peningkatan kolesterol dalam darah. Kesehatan tubuh seseorang menurun karena konsumsi daging sapi berlebihan.",
      "Daging sapi dapat membantu pembentukan otot pada tubuh manusia.",
      "Orang yang terlihat kurang berenergi disarankan mengonsumsi daging sapi.",
      "Konsumsi daging sapi secukupnya tidak memberikan manfaat bagi tubuh."
    ],
    kunci: 1,
    pembahasan: "Pernyataan bahwa daging sapi tidak menyebabkan peningkatan kolesterol dalam darah bertentangan langsung dengan informasi bahwa konsumsi daging sapi berlebihan meningkatkan kadar kolesterol."
  },
  {
    id: "PU-16",
    subtes: "PU",
    nomor: 16,
    pertanyaan: "Menanam tanaman organik semakin diminati karena tidak menggunakan bahan kimia dan lebih menyehatkan. Salah satu jenis tanaman organik yang banyak ditanam adalah tanaman X yang mengandung serat tinggi dan kaya akan antioksidan. Berdasarkan paparan tersebut, manakah simpulan yang PALING TEPAT?",
    opsi: [
      "Hanya tanaman organik jenis X yang tidak menggunakan bahan kimia.",
      "Beberapa orang menyukai tanaman organik jenis X karena kaya nutrisi.",
      "Tanaman organik yang sehat pasti mengandung serat.",
      "Semua tanaman organik mengandung serat yang tinggi.",
      "Tanaman organik selain jenis X tidak kaya akan antioksidan."
    ],
    kunci: 1,
    pembahasan: "Tanaman X banyak ditanam dan memiliki kandungan serat tinggi serta kaya antioksidan (nutrisi), sehingga simpulan yang paling tepat tanpa overgeneralisasi adalah B."
  },
  {
    id: "PU-17",
    subtes: "PU",
    nomor: 17,
    pertanyaan: "Saat ini stok buah-buahan di pasar sangat banyak karena panen raya tidak gagal. Biasanya, saat musim hujan, petani gagal panen. Berdasarkan pernyataan di atas, manakah simpulan yang BENAR?",
    opsi: [
      "Saat ini akan memasuki musim hujan.",
      "Saat ini bukan musim hujan.",
      "Saat ini petani buah mengalami gagal panen.",
      "Saat ini stok buah di pasar terbatas.",
      "Saat ini stok buah di pasar sesuai kebutuhan."
    ],
    kunci: 1,
    pembahasan: "Jika musim hujan → petani gagal panen. Fakta: panen raya tidak gagal. Dengan modus tollens, saat ini bukan musim hujan."
  },
  {
    id: "PU-18",
    subtes: "PU",
    nomor: 18,
    pertanyaan: "Atlet X meraih juara nasional berkat dukungan pelatih yang berpengalaman dan motivasi berprestasi yang kuat. Motivasi yang kuat terlihat dari intensitas latihan yang rutin dan ketepatan waktu menghadiri latihan. Selain itu, faktor pengalaman pelatih menyebabkan atlet terjaga kebugarannya yang terlihat melalui daya tahan tubuh yang kuat dan berat badan yang terjaga. Jika Atlet X memiliki bentuk tubuh yang atletis, manakah simpulan di bawah ini yang PALING MUNGKIN BENAR?",
    opsi: [
      "Atlet X melakukan latihan fisik secara rutin.",
      "Atlet X dibimbing oleh pelatih yang berpengalaman.",
      "Atlet X datang tepat waktu ketika mengikuti latihan.",
      "Atlet X baru saja meraih predikat juara nasional.",
      "Atlet X memiliki motivasi berprestasi yang tinggi."
    ],
    kunci: 1,
    pembahasan: "Bentuk tubuh yang atletis dan berat badan terjaga berkaitan dengan kebugaran fisik yang disebabkan oleh bimbingan pelatih berpengalaman."
  },
  {
    id: "PU-19",
    subtes: "PU",
    nomor: 19,
    pertanyaan: "Kondisi tanaman pada saat dibeli sangat subur dan indah untuk hiasan rumah. Setelah dipelihara selama dua bulan oleh kakak, tanaman tersebut daunnya sering rontok dan menguning. Manakah pernyataan berikut yang PALING MUNGKIN BENAR menjelaskan perbedaan kedua kondisi tersebut?",
    opsi: [
      "Pada awal membeli tanaman tersebut, kakak rajin merawat dan memberikan pupuk.",
      "Kakak tidak mengganti tanah yang sudah kering pada tanaman tersebut.",
      "Tanaman sering diletakkan di halaman yang terkena sinar matahari langsung.",
      "Setelah dirawat kakak, tanaman tersebut jarang diberi pupuk yang dapat menyuburkan.",
      "Tanaman tersebut memerlukan aktivitas perawatan yang sulit dan membutuhkan perhatian."
    ],
    kunci: 3,
    pembahasan: "Perbedaan kondisi awal (subur) dan setelah dirawat (daun rontok dan menguning) paling mungkin dijelaskan oleh kurangnya pemberian pupuk penyubur selama dirawat kakak."
  },
  {
    id: "PU-20",
    subtes: "PU",
    nomor: 20,
    pertanyaan: "Antrean pembuatan Surat Izin Mengemudi (SIM) keliling dibuka untuk umum selama seminggu. Jumlah antrean penduduk yang akan membuat SIM dari hari ketiga sampai dengan hari ketujuh berturut-turut adalah 59, 54, 62, 57, dan 65. Jika jumlah antrean pembuatan SIM tersebut bersifat konstan sejak hari pertama, jumlah penduduk yang antre di hari pertama adalah …",
    opsi: ["49", "51", "54", "56", "67"],
    kunci: 3,
    pembahasan: "Pola hari ke-3 hingga ke-7: 59 → (-5) → 54 → (+8) → 62 → (-5) → 57 → (+8) → 65. Mundur ke belakang: Hari ke-2 = 59 - 8 = 51. Hari ke-1 = 51 + 5 = 56."
  },
  {
    id: "PU-21",
    subtes: "PU",
    nomor: 21,
    pertanyaan: "Perbandingan antara daun kering, tanah, dan kotoran ternak untuk membuat pupuk kompos adalah 8 : 4 : 2. Jika daun kering dan kotoran ternak yang digunakan adalah 80 kg, berapa total massa pupuk kompos yang dihasilkan?",
    opsi: ["96 kg", "104 kg", "112 kg", "120 kg", "128 kg"],
    kunci: 2,
    pembahasan: "Perbandingan daun kering + kotoran ternak = 8 + 2 = 10 bagian = 80 kg, sehingga 1 bagian = 8 kg. Total massa = (8 + 4 + 2) × 8 = 14 × 8 = 112 kg."
  },
  {
    id: "PU-22",
    subtes: "PU",
    nomor: 22,
    pertanyaan: "Bilangan yang PALING MENDEKATI hasil pengurangan 6,75 − 88% adalah …",
    opsi: ["4 ¼", "4 ⅖", "5 ¾", "5 ⅘", "6 ⅕"],
    kunci: 3,
    pembahasan: "6,75 − 0,88 = 5,87. Nilai pecahan desimal pada opsi D adalah 5 ⅘ = 5,80 (selisih hanya 0,07, paling dekat dibanding 5 ¾ = 5,75)."
  },
  {
    id: "PU-23",
    subtes: "PU",
    nomor: 23,
    pertanyaan: "Diagram garis di bawah menunjukkan data keuangan seorang pegawai yang bekerja di sebuah perusahaan dari tahun 2019 sampai tahun 2023.\n\nBerdasarkan data dalam diagram tersebut, manakah pernyataan yang PALING TEPAT untuk menggambarkan keuangan pegawai tersebut pada tahun 2024?",
    svgType: "pu_chart_keuangan",
    opsi: [
      "Pendapatan lebih besar daripada belanja.",
      "Belanja lebih besar daripada pendapatan.",
      "Belanja lebih besar daripada tahun sebelumnya.",
      "Pendapatan lebih besar daripada tahun sebelumnya.",
      "Selisih pendapatan dari belanja sama dengan tahun sebelumnya."
    ],
    kunci: 0,
    pembahasan: "Dari tahun 2021 hingga 2023, kurva Pendapatan (P) konsisten berada di atas kurva Belanja (B) dengan tren kenaikan stabil, sehingga pada 2024 pendapatan paling mungkin lebih besar daripada belanja."
  },
  {
    id: "PU-24",
    subtes: "PU",
    nomor: 24,
    pertanyaan: "Diagram garis di atas menunjukkan data jumlah penumpang kereta api kelas bisnis (biru) dan ekonomi (oranye) dari tahun 2019 sampai tahun 2023.\n\nBerdasarkan data dalam diagram tersebut, pada tahun berapa jumlah penumpang kereta api kelas bisnis memiliki persentase PALING BESAR?",
    svgType: "pu_chart_keuangan",
    opsi: ["2019", "2020", "2021", "2022", "2023"],
    kunci: 1,
    pembahasan: "Pada tahun 2020, nilai garis biru (30) dibanding total (30 + 20 = 50) mencapai 60%, yang merupakan persentase terbesar dibanding tahun lainnya."
  },
  {
    id: "PU-25",
    subtes: "PU",
    nomor: 25,
    pertanyaan: "Di bawah ini adalah diagram mengenai persentase kandungan bahan pada suatu produk kue, yaitu tepung terigu, gula, susu bubuk, mentega, dan garam.\n\nJika total bahan yang digunakan untuk membuat kue tersebut adalah 200 gram, total jumlah bahan yang di atas 20% adalah …",
    svgType: "pu_pie_kue",
    opsi: ["76", "88", "96", "124", "160"],
    kunci: 3,
    pembahasan: "Bahan dengan persentase di atas 20% adalah Tepung (36%) dan Susu (26%). Total = (36% + 26%) × 200 gram = 62% × 200 = 124 gram."
  },
  {
    id: "PU-26",
    subtes: "PU",
    nomor: 26,
    pertanyaan: "Sebuah usaha kecil menengah penjual bendera membeli kain selama lima hari berturut-turut sebesar 3, 7, 11, 15, dan 19 meter. Kain tersebut menghasilkan bendera sebanyak 7, 10, 15, 18, dan 23 buah. Jika tren perubahan tersebut bersifat konstan, berapa buah bendera dihasilkan pada hari ke-6?",
    opsi: ["22", "23", "24", "25", "26"],
    kunci: 4,
    pembahasan: "Pola jumlah bendera: 7 → (+3) → 10 → (+5) → 15 → (+3) → 18 → (+5) → 23. Maka hari ke-6 = 23 + 3 = 26 buah."
  },
  {
    id: "PU-27",
    subtes: "PU",
    nomor: 27,
    pertanyaan: "Gaji seorang manajer di sebuah perusahaan 60% lebih tinggi daripada gaji seorang staf. Jika gaji seorang staf adalah Rp5.000.000,00, berapakah gaji seorang manajer?",
    opsi: ["Rp7.500.000,00", "Rp8.000.000,00", "Rp8.500.000,00", "Rp9.000.000,00", "Rp9.500.000,00"],
    kunci: 1,
    pembahasan: "Gaji manajer = Rp5.000.000 + (60% × Rp5.000.000) = Rp5.000.000 + Rp3.000.000 = Rp8.000.000,00."
  },
  {
    id: "PU-28",
    subtes: "PU",
    nomor: 28,
    pertanyaan: "Bacalah dua informasi berikut!\n(1) Sebuah kelas memiliki 30 siswa dan rata-rata nilai Matematika kelas tersebut adalah 80\n(2) Total nilai Matematika 30 siswa di kelas adalah 2.400\n\nPilihlah informasi yang dapat digunakan untuk menjawab pertanyaan, \"Berapakah rata-rata nilai Matematika kelas tersebut?\"",
    opsi: [
      "Cukup (1)",
      "Cukup (2)",
      "Informasi (1) dan (2)",
      "Menggunakan (1) saja atau (2) saja",
      "Kedua informasi tidak cukup"
    ],
    kunci: 3,
    pembahasan: "Pernyataan (1) langsung menyebutkan rata-rata = 80. Pernyataan (2) memberikan total 2.400 untuk 30 siswa sehingga rata-rata = 2.400 / 30 = 80. Keduanya cukup secara mandiri."
  },
  {
    id: "PU-29",
    subtes: "PU",
    nomor: 29,
    pertanyaan: "Penilaian mata pelajaran X terdiri dari teori dan praktikum. Bobot nilai teori ¼ kali nilai praktikum. Berikut data rerata kedua nilai di lima kelas. Kelas manakah yang memiliki nilai mata pelajaran X PALING RENDAH?",
    tableData: {
      headers: ["Kelas", "Nilai Teori", "Nilai Praktikum"],
      rows: [
        ["P", "50", "55"],
        ["Q", "40", "60"],
        ["R", "50", "60"],
        ["S", "70", "55"],
        ["T", "70", "40"]
      ]
    },
    opsi: ["P", "Q", "R", "S", "T"],
    kunci: 4,
    pembahasan: "Perbandingan bobot Teori : Praktikum = 1 : 4. Skor terbobot P = (50 + 4×55)/5 = 54; Q = (40 + 240)/5 = 56; R = (50 + 240)/5 = 58; S = (70 + 220)/5 = 58; T = (70 + 160)/5 = 46. Nilai paling rendah adalah kelas T."
  },
  {
    id: "PU-30",
    subtes: "PU",
    nomor: 30,
    pertanyaan: "Campuran matcha, gula, dan susu digunakan dalam pembuatan minuman matcha dengan perbandingan 4 : 3 : 5. Jika berat matcha dan gula dalam campuran tersebut adalah 42 liter. Berapa berat minuman matcha yang dihasilkan?",
    opsi: ["67 liter", "72 liter", "82 liter", "98 liter", "120 liter"],
    kunci: 1,
    pembahasan: "Matcha + gula = 4 + 3 = 7 bagian = 42 liter → 1 bagian = 6 liter. Total minuman = (4 + 3 + 5) × 6 = 12 × 6 = 72 liter."
  }
];

const PPU_TEKS_1 = `Bacalah informasi berikut untuk nomor 1 sampai 4.

(1) Perkembangan industri kopi di Indonesia ditandai dengan munculnya kedai kopi modern. (2) Kedai kopi ini menawarkan kopi berkualitas tinggi serta suasana nyaman dan desain interior yang menarik. (3) Kedai kopi modern menjadi tempat berkumpul, bekerja, dan bersosialisasi bagi kaum urban.
(4) Saat ini industri kopi di Indonesia telah berkembang pesat. (5) Indonesia menjadi salah satu produsen kopi terbesar di dunia, bersama dengan Brasil, Vietnam, dan Kolombia. (6) Kopi Indonesia telah menjadi komoditas ekspor yang penting karena menyumbang devisa bagi negara. (7) Di balik kesuksesan industri kopi Indonesia, terdapat peran penting para petani kopi. (8) Perjalanan industri kopi di Indonesia adalah sebuah kisah panjang yang penuh lika-liku. (9) Ada jerih payah para petani kopi sekaligus sejarah panjang kopi di bumi pertiwi saat kita menikmati secangkir kopi.`;

const PPU_TEKS_2 = `Bacalah informasi berikut untuk nomor 5 sampai 8.

(1) Sebuah studi terbaru mengungkapkan fakta mengejutkan bahwa kelelahan pada remaja memiliki dampak yang lebih luas dari sekadar kesulitan berkonsentrasi saat belajar. (2) Sekitar 40% remaja melaporkan bahwa mereka mengalami rasa kantuk yang cukup sering. (3) Kondisi ini tidak hanya mengganggu aktivitas belajar mereka di sekolah, tetapi juga berpotensi memicu perilaku yang tidak diinginkan. (4) Penelitian tersebut menunjukkan adanya hubungan antara kelelahan pada remaja dan peningkatan kecenderungan melakukan tindakan antisosial.
(5) Remaja yang sering merasa lelah akan cenderung lebih sering berbohong, menipu, mencuri, bahkan terlibat dalam perkelahian. (6) Meskipun banyak penelitian menyoroti kesulitan tidur pada remaja, studi ini memberikan pemahaman yang lebih mendalam dan menggali lebih jauh dampak kelelahan terhadap perilaku remaja.
(7) Hasilnya sangat … dan menggarisbawahi … mengatasi kondisi kelelahan pada remaja secara serius.`;

const PPU_TEKS_3 = `Bacalah informasi berikut untuk nomor 9 sampai 12.

(1) Saat ini kecerdasan buatan atau artificial intelligence (AI) bukan hanya tentang robot atau sistem otomatisasi yang biasa digunakan dalam aktivitas sehari-hari. (2) AI juga menjadi sahabat terbaik dalam perawatan kulit. (3) Tren AI dalam industri kecantikan merupakan revolusi kecantikan yang menggabungkan kecerdasan buatan dengan ilmu perawatan kulit. (4) Melalui teknologi cerdas dalam pemrosesan data, AI mampu menganalisis kondisi kulit secara cepat (real-time), mengidentifikasi masalah kulit secara spesifik, dan memberikan rekomendasi perawatan yang disesuaikan dengan tipe kulit setiap individu.
(5) Tidak hanya itu, AI dalam dunia kecantikan juga membantu mengembangkan formula baru yang inovatif, memprediksi tren kecantikan, dan menyesuaikan pengalaman konsumen dengan kebutuhan kulit masing-masing. (6) Dengan demikian, tren AI tidak hanya mengubah cara pembuatan dan penjualan produk kecantikan, tetapi juga membangun interaksi konsumen dengan AI untuk perawatan kecantikan mereka sehari-hari.`;

const PPU_TEKS_4 = `Bacalah informasi berikut untuk nomor 13 sampai 16.

¹Guru harus menjadi sosok yang mencerahkan. ²Dalam proses pembelajaran di sekolah, keteladanan guru akan tertanam dalam diri siswa sampai kapan pun. ³Oleh karena itu, guru harus dapat membuka alam pikiran dan jiwa siswa, memupuk nilai kasih sayang, dan pemahaman kebhinekaan. ⁴Inilah sejatinya pendidikan karakter.
⁵Pemaknaan peran guru di sekolah berangkat dari fenomena interaksi sosial saat ini. ⁶Sayangnya, kondisi saat ini cenderung mencerminkan penurunan interaksi sosial. ⁷Di tingkat keluarga pun, nilai-nilai yang sudah banyak bergeser, seperti berkurangnya komunikasi antara orang tua dan anak. ⁸Di Sekolah, karena lebih banyak digantikan oleh teknologi, kecenderungan peran guru dilihat sebagai pengajar daripada pendidik. ⁹Dalam masyarakat, interaksi dua arah sudah banyak digantikan oleh interaksi satu arah melalui aplikasi dalam ponsel.
(Diadaptasi dari https://pendidikan.karangsemkab.go.id/)`;

const PPU_TEKS_5 = `Bacalah informasi berikut untuk nomor 17 sampai 19.

¹Siklon tropis selalu menimbulkan dampak kerusakan yang sangat besar pada tempat-tempat yang dilaluinya. ²Siklon ini menghasilkan hamburan angin kencang disertai hujan deras berjam-jam yang akan mengakibatkan terjadinya banjir, gelombang tinggi, dan badai.
³Siklon tropis di laut dapat mengganggu pelayaran internasional dan berpotensi menenggelamkan kapal. ⁴Selain itu, siklon tropis juga dapat memutar air dan menimbulkan gelombang laut yang tinggi. ⁵Di daratan, siklon dapat merusak kendaraan, bangunan, jembatan, dan benda-benda lain. ⁶Kerusakan tersebut selama siklon berlangsung dapat berubah menjadi puing-puing yang terbang dan mematikan. ⁷Siklon ini dapat menaikkan permukaan laut dan mengancam daratan. ⁸Selanjutnya, perputaran siklon tropis yang mencapai daratan dan gerakan berputar angin di sekelilingnya akan menghasilkan tornado.
(Diadaptasi dari https://web-meteo.bmkg.go.id/)`;

const SOAL_PPU = [
  { id: "PPU-1", subtes: "PPU", nomor: 1, bacaan: PPU_TEKS_1, pertanyaan: "Kelompok kata dalam bacaan tersebut yang memiliki pola makna dengan 'bengkel mobil' adalah …", opsi: ["kedai kopi (kalimat 1)", "desain interior (kalimat 2)", "kaum urban (kalimat 3)", "peran penting (kalimat 7)", "sejarah panjang (kalimat 9)"], kunci: 0, pembahasan: "'Bengkel mobil' bermakna tempat untuk (memperbaiki) mobil, sama polanya dengan 'kedai kopi' (tempat untuk menjual/menikmati kopi)." },
  { id: "PPU-2", subtes: "PPU", nomor: 2, bacaan: PPU_TEKS_1, pertanyaan: "Fungsi kata penghubung 'serta' dalam kalimat (2) adalah …", opsi: ["menjelaskan hubungan sebab-akibat", "menunjukkan alasan", "memberikan informasi tambahan", "memerinci pernyataan", "menandai hubungan logis"], kunci: 2, pembahasan: "Kata penghubung 'serta' merupakan konjungsi aditif yang berfungsi menambahkan atau memberikan informasi tambahan." },
  { id: "PPU-3", subtes: "PPU", nomor: 3, bacaan: PPU_TEKS_1, pertanyaan: "Hubungan kata 'kopi' dan kata 'petani' sama dengan hubungan kata 'emas' dan kata …", opsi: ["perajin", "pedagang", "pengoleksi", "penambang", "pembeli"], kunci: 3, pembahasan: "Kopi dihasilkan/diusahakan oleh petani, sedangkan emas dihasilkan/digali oleh penambang." },
  { id: "PPU-4", subtes: "PPU", nomor: 4, bacaan: PPU_TEKS_1, pertanyaan: "Kelompok kata 'menyumbang devisa' dalam kalimat (6) memiliki makna paling dekat dengan kelompok kata …", opsi: ["memberikan keuntungan", "mendatangkan kebaikan", "membagikan laba", "mendukung pembangunan", "menyediakan kontribusi"], kunci: 4, pembahasan: "Kata 'menyumbang' bersinonim dengan 'menyediakan kontribusi' (dalam konteks pemasukan devisa negara)." },
  { id: "PPU-5", subtes: "PPU", nomor: 5, bacaan: PPU_TEKS_2, pertanyaan: "Kata yang memiliki makna lebih luas dari kata 'remaja' dalam kalimat (2) adalah …", opsi: ["Dewasa", "Anak", "Usia", "Manusia", "Masyarakat"], kunci: 3, pembahasan: "Dalam relasi hipernim-hiponim, 'manusia' mencakup semua kelompok usia (anak, remaja, dewasa)." },
  { id: "PPU-6", subtes: "PPU", nomor: 6, bacaan: PPU_TEKS_2, pertanyaan: "Kata 'kesulitan' pada kalimat (1) dalam bacaan tersebut paling dekat maknanya dengan kata …", opsi: ["Kekurangan", "Batasan", "Urusan", "Masalah", "Penyakit"], kunci: 3, pembahasan: "Dalam konteks kesulitan berkonsentrasi, makna yang paling dekat adalah 'masalah' (hambatan/kendala)." },
  { id: "PPU-7", subtes: "PPU", nomor: 7, bacaan: PPU_TEKS_2, pertanyaan: "Perumpamaan pada bacaan tersebut dapat ditemukan pada kata …", opsi: ["Berkonsentrasi (kalimat 1)", "Belajar (kalimat 3)", "Melakukan (kalimat 4)", "Mencuri (kalimat 5)", "Menggali (kalimat 6)"], kunci: 4, pembahasan: "Kata 'menggali' (dalam 'menggali lebih jauh dampak kelelahan') digunakan secara kias/perumpamaan, bukan arti fisik menggali tanah." },
  { id: "PPU-8", subtes: "PPU", nomor: 8, bacaan: PPU_TEKS_2, pertanyaan: "Kalimat (7) dalam bacaan tersebut akan menjadi bermakna bila dilengkapi dengan kata-kata …", opsi: ["Berdampak ; keharusan", "Nyata ; wajibnya", "Berarti ; potensi", "Jelas ; kemungkinan", "Signifikan ; pentingnya"], kunci: 4, pembahasan: "'Hasilnya sangat signifikan dan menggarisbawahi pentingnya mengatasi kondisi kelelahan...' membentuk kalimat baku dan padu." },
  { id: "PPU-9", subtes: "PPU", nomor: 9, bacaan: PPU_TEKS_3, pertanyaan: "Bentuk pe-an pada kata 'perawatan' dalam kalimat (2) mempunyai makna yang sama dengan bentuk pe-an pada kalimat …", opsi: ["Di pelabuhan itu, banyak kapal pesiar singgah dalam waktu yang cukup lama.", "Ikan-ikan yang ditangkap para nelayan dijual di pelelangan ikan.", "Para petani modern sudah menerapkan teknologi pembenihan.", "Perumahan yang ramah lingkungan harus disiapkan oleh pemerintah.", "Sebenarnya cerita pewayangan menggambarkan peristiwa dunia nyata."], kunci: 2, pembahasan: "Konfiks pe-an pada 'perawatan' bermakna proses/hal merawat, sama seperti 'pembenihan' (proses membenihkan)." },
  { id: "PPU-10", subtes: "PPU", nomor: 10, bacaan: PPU_TEKS_3, pertanyaan: "Kelompok kata yang berpasangan tetap dalam bacaan tersebut adalah …", opsi: ["Sahabat terbaik (kalimat 2)", "Kecerdasan buatan (kalimat 3)", "Tipe kulit (kalimat 4)", "Formula baru (kalimat 5)", "Produk kecantikan (kalimat 6)"], kunci: 1, pembahasan: "'Kecerdasan buatan' adalah istilah majemuk/kolokasi tetap (terjemahan dari artificial intelligence) yang tidak dapat disisipi kata lain." },
  { id: "PPU-11", subtes: "PPU", nomor: 11, bacaan: PPU_TEKS_3, pertanyaan: "Sesuai dengan konteks dalam bacaan tersebut, kata 'cerdas' (kalimat 4) memiliki makna yang berlawanan dengan kata …", opsi: ["Bodoh", "Kolot", "Lambat", "Kuno", "Manual"], kunci: 4, pembahasan: "Dalam konteks teknologi pemrosesan data otomatis/AI, lawan kata 'cerdas' (otomatis/smart) adalah 'manual'." },
  { id: "PPU-12", subtes: "PPU", nomor: 12, bacaan: PPU_TEKS_3, pertanyaan: "Kata dalam bacaan tersebut yang mengacu pada makna yang sebenarnya adalah …", opsi: ["Sahabat (kalimat 2)", "Revolusi (kalimat 3)", "Perawatan (kalimat 4)", "Dunia (kalimat 5)", "Membangun (kalimat 6)"], kunci: 2, pembahasan: "'Perawatan' kulit bermakna denotatif (sebenarnya), sedangkan sahabat (untuk AI), revolusi, dunia kecantikan, dan membangun interaksi bermakna kias/konotatif." },
  { id: "PPU-13", subtes: "PPU", nomor: 13, bacaan: PPU_TEKS_4, pertanyaan: "Kata yang tepat di awal paragraf dua untuk menghubungkan kedua paragraf di atas adalah …", opsi: ["dengan demikian", "di samping itu", "maka dari itu", "sebagai tambahan", "berbeda dengan hal di atas"], kunci: 4, pembahasan: "Paragraf 1 membahas idealisme peran guru, sedangkan paragraf 2 menyoroti penurunan interaksi sosial saat ini, sehingga tepat dihubungkan dengan 'berbeda dengan hal di atas'." },
  { id: "PPU-14", subtes: "PPU", nomor: 14, bacaan: PPU_TEKS_4, pertanyaan: "Ungkapan 'kecenderungan peran guru lebih dilihat sebagai pengajar daripada pendidik' pada kalimat (8) dapat disempurnakan menjadi …", opsi: ["peran guru cenderung dilihat lebih sebagai pengajar daripada pendidik", "guru cenderung berperan untuk dilihat sebagai pengajar daripada pendidik", "pengajar daripada pendidik cenderung lebih dilihat sebagai peran guru", "dilihatnya peran guru, lebih cenderung pengajar daripada pendidik", "daripada pendidik, guru cenderung lebih dilihat berperan sebagai pengajar"], kunci: 0, pembahasan: "Kalimat paling efektif dan lugas strukturnya adalah 'peran guru cenderung dilihat lebih sebagai pengajar daripada pendidik'." },
  { id: "PPU-15", subtes: "PPU", nomor: 15, bacaan: PPU_TEKS_4, pertanyaan: "Frasa 'membuka alam pikiran dan jiwa siswa, memupuk kasih sayang, dan pemahaman kebhinekaan' pada kalimat (3) dapat diperbaiki menjadi …", opsi: ["kata membuka seharusnya keterbukaan", "kata memupuk seharusnya pemupukan", "kata kebhinekaan seharusnya berbhineka", "kata pikiran seharusnya pemikiran", "kata pemahaman seharusnya memahami"], kunci: 4, pembahasan: "Agar paralel dengan verba aktif 'membuka' dan 'memupuk', nomina 'pemahaman' harus diubah menjadi verba aktif 'memahami'." },
  { id: "PPU-16", subtes: "PPU", nomor: 16, bacaan: PPU_TEKS_4, pertanyaan: "Kalimat yang tidak logis dalam bacaan adalah …", opsi: ["kalimat (2)", "kalimat (4)", "kalimat (6)", "kalimat (7)", "kalimat (9)"], kunci: 3, pembahasan: "Kalimat (7) 'Di tingkat keluarga pun, nilai-nilai yang sudah banyak bergeser...' tidak memiliki predikat utama karena adanya kata 'yang' (anak kalimat tak berinduk)." },
  { id: "PPU-17", subtes: "PPU", nomor: 17, bacaan: PPU_TEKS_5, pertanyaan: "Tujuan penggunaan kata 'akan' pada kalimat (2) adalah …", opsi: ["mewajibkan", "menjanjikan", "memastikan", "membiasakan", "menginginkan"], kunci: 2, pembahasan: "Kata 'akan' dalam teks ilmiah tersebut menunjukkan kepastian konsekuensi/dampak yang ditimbulkan oleh siklon tropis." },
  { id: "PPU-18", subtes: "PPU", nomor: 18, bacaan: PPU_TEKS_5, pertanyaan: "Kalimat 'Bunga sekedel dengan ukurannya yang sangat besar mampu memikat masyarakat sekitar juga menantang para pecinta flora' memiliki pola kalimat yang sama dengan kalimat …", opsi: ["(1)", "(2)", "(3)", "(5)", "(7)"], kunci: 2, pembahasan: "Pola S + P1 + O1 + dan + P2 + O2 sama dengan kalimat (3): 'Siklon tropis di laut (S) dapat mengganggu (P1) pelayaran internasional (O1) dan berpotensi menenggelamkan (P2) kapal (O2)'." },
  { id: "PPU-19", subtes: "PPU", nomor: 19, bacaan: PPU_TEKS_5, pertanyaan: "Pandangan penulis terhadap kemunculan siklon tropis adalah …", opsi: ["sedikit cemas", "agak berhati-hati", "sangat tertantang", "tidak peduli", "penuh kewaspadaan"], kunci: 4, pembahasan: "Penulis memaparkan berbagai dampak destruktif siklon tropis di laut dan daratan secara rinci sebagai bentuk kewaspadaan." },
  { id: "PPU-20", subtes: "PPU", nomor: 20, pertanyaan: "Kera mengambil kelapa: \"Scimmia rampina coroco\"\nTupai memakan mangga: \"Sciura mangia mangiro\"\nMangga diambil tupai: \"Corocheco sciura mangia\"\n\nBagaimana mengatakan \"Kelapa dimakan kera\" dengan bahasa tersebut?", opsi: ["Mangichero sciura rampina", "Mangichero scimmia rampina", "Mangichero scimmia mangia", "Corocheco scimmia rampina", "Coroccheco sciura rampina"], kunci: 1, pembahasan: "Kera=scimmia, mengambil=rampina, kelapa=coroco. Tupai=sciura, memakan=mangia, mangga=mangiro. Kalimat pasif membalik urutan (Objek + Pelaku + Verba) dengan akhiran -chero/-checo pada objek/verba: 'Kelapa dimakan kera' → Mangichero scimmia rampina." }
];

const PBM_TEKS_1 = `(1) Lahan sawit menjadi satu dari banyak penyebab deforestasi (alih fungsi lahan dari hutan ke perkebunan). (2) Deforestasi berdampak negatif pada lingkungan, karena berkontribusi pada pelepasan emisi karbon. (3) Deforestasi juga menyebabkan degradasi tanah dan pencemaran air. (4) Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, tetapi sisi negatifnya tidak dapat diabaikan. (5) Situasi itu menunjukkan perlu sinkronisasi antara mengembangkan energi terbarukan yang ramah lingkungan dan dukungan ketahanan pangan global. (6) Solusinya adalah penemuan alternatif bahan baku untuk produksi biodiesel yang tidak bersaing langsung dengan sektor pangan, misalnya penggunaan limbah. (7) Dengan berfokus pada penggunaan limbah, seperti minyak jelantah (minyak goreng sisa), biofuel menjadi solusi dalam mendukung kebutuhan energi tanpa merusak lingkungan. (8) Untuk itu, diperlukan pendekatan holistik agar perumusan kebijakan biofuel mempertimbangkan keselamatan lingkungan.

Diadaptasi dari https://mediaindonesia.com/`;

const PBM_TEKS_2 = `(1) Tujuan pendidikan adalah mengembangkan dan mengoptimalkan daya anak didik agar siap menyongsong masa depan sesuai dengan zamannya. (2) Saat ini teknologi yang berkembang dengan pesat memicu pada perubahan yang cepat pula, bahkan tidak terduga. (3) Laporan Dell Technology menyebutkan bahwa 85 persen pekerjaan pada 2030 yang akan dimasuki Generasi Z dan Alpha belum ditemukan. (4) Sementara itu, konsep otomasi di era 4.0 juga akan mengubah struktur dan lapangan pekerjaan. (5) Padahal, institusi dari pendidikan formal saat ini dinilai belum optimal membekali siswa dengan keterampilan praktis yang menjadi modal siswa untuk mengembangkan diri secara mandiri atau masuk dunia kerja. (6) Paradigma pendidikan sudah bergeser mengikuti perkembangan zaman, tetapi sistem pendidikan belum …

Diadaptasi dari https://mediaindonesia.com/`;

const PBM_TEKS_3 = `Bacalah informasi berikut untuk nomor 11 sampai 15.

¹Penelitian terbaru menunjukkan adanya kebutuhan mendesak terhadap penelitian dan bukti mengenai dampak perubahan iklim terhadap malaria dan penyakit tropis terabaikan (NTD). ²Para peneliti meninjau 42.693 artikel penelitian. ³Artikel-artikel tersebut menyatakan bahwa belum ada pemahaman yang memadai tentang [...] dari perubahan pola iklim yang disebabkan oleh manusia terhadap malaria dan NTD. ⁴Temuan itu menyoroti pergeseran dalam prevalensi, kejadian, jangkauan, dan intensitas malaria dan sejumlah NTD. ⁵Pergeseran tersebut mungkin yang terparah pada masyarakat yang telah terkena dampak perubahan iklim secara tidak proporsional. ⁶Penelitian itu juga menyoroti perlunya pemodelan yang lebih komprehensif, kolaboratif, dan terstandardisasi. ⁷Pemodelan tersebut akan membantu kita memahami dan memprediksi dampak perubahan iklim terhadap malaria dan NTD, baik secara langsung maupun tidak langsung.
(Diadaptasi dari https://sehatnegeriku.kemkes.go.id/)`;

const PBM_TEKS_4 = `Bacalah informasi berikut untuk nomor 16 sampai 20.

¹Artificial Intelligence (AI) dalam keamanan siber menjadi semakin penting seiring meningkatnya ancaman dan kompleksitas serangan digital. ²Dengan algoritma pembelajaran mesin, AI dapat menganalisis pola data dalam jumlah besar untuk mengidentifikasi aktivitas mencurigakan yang mungkin terlewat oleh metode tradisional. ³Menurut Williem menyatakan, kemampuan AI ini memungkinkan sistem untuk mendeteksi potensi serangan secara real-time dan bahkan memprediksi ancaman sebelum terjadi. ⁴[...], AI memperkuat keamanan dengan mengotomatisasi tindakan pencegahan, seperti memblokir akses atau mengisolasi jaringan, sehingga memperkecil resiko pencurian data sensitif. ⁵Di lingkungan perusahaan, AI juga mendukung strategi keamanan proaktif yang menjaga kepercayaan pelanggan dan melindungi reputasi perusahaan. ⁶Dengan respons otomatis terhadap anomali dan kemampuan deteksi dini, perusahaan dapat mengurangi waktu tanggap terhadap insiden siber yang kritis.
(Diadaptasi dari https://tekno.kompas.com/)`;

const SOAL_PBM = [
  { id: "PBM-1", subtes: "PBM", nomor: 1, bacaan: PBM_TEKS_1, pertanyaan: "Penggunaan kata bercetak tebal yang tidak tepat terdapat pada kalimat nomor … (Kata: (2) pelepasan, (3) pencemaran, (5) dukungan, (6) penemuan, (8) perumusan)", opsi: ["(2)", "(3)", "(5)", "(6)", "(8)"], kunci: 3, pembahasan: "Pada kalimat (6), 'penemuan alternatif bahan baku' lebih tepat menggunakan 'pengembangan' atau 'pemanfaatan' alternatif yang sesuai konteks produksi biodiesel (sesuai kunci jawaban: D)." },
  { id: "PBM-2", subtes: "PBM", nomor: 2, bacaan: PBM_TEKS_1, pertanyaan: "Kalimat berikut perlu dimasukkan dalam bacaan tersebut:\n\"Pengembangan potensi biodiesel dengan menggunakan bahan baku limbah memerlukan dukungan investasi teknologi bioenergi.\"\nKalimat tersebut paling tepat ditempatkan setelah kalimat nomor …", opsi: ["(2)", "(4)", "(6)", "(7)", "(8)"], kunci: 2, pembahasan: "Kalimat (6) memperkenalkan solusi bahan baku limbah untuk produksi biodiesel, sehingga kalimat tambahan tentang pengembangan potensi biodiesel berbahan baku limbah tepat diletakkan setelah kalimat (6)." },
  { id: "PBM-3", subtes: "PBM", nomor: 3, bacaan: PBM_TEKS_1, pertanyaan: "Penggunaan tanda koma yang salah terdapat pada kalimat nomor …", opsi: ["(2)", "(4)", "(6)", "(7)", "(8)"], kunci: 0, pembahasan: "Pada kalimat (2), anak kalimat 'karena berkontribusi pada pelepasan emisi karbon' berada setelah induk kalimat, sehingga tidak perlu didahului tanda koma." },
  { id: "PBM-4", subtes: "PBM", nomor: 4, bacaan: PBM_TEKS_1, pertanyaan: "Kalimat manakah yang merupakan kalimat efektif dari kalimat (4)?", opsi: ["Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, tetapi sisi negatifnya tidak dapat diabaikan.", "Minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, meskipun sisi negatifnya tidak dapat diabaikan.", "Minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, tetapi sisi negatifnya tidak dapat diabaikan.", "Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, sisi negatifnya juga tidak dapat diabaikan.", "Meskipun minyak kelapa sawit berpotensi menjadi sumber bahan bakar ramah lingkungan, sisi negatifnya tidak dapat diabaikan"], kunci: 3, pembahasan: "Konjungsi intrakalimat bertingkat 'meskipun' tidak boleh dipasangkan dengan 'tetapi'. Opsi D menghilangkan 'tetapi' dan diakhiri tanda titik dengan tepat." },
  { id: "PBM-5", subtes: "PBM", nomor: 5, pertanyaan: "(1) Dalam rangka memperingati Hari Pahlawan, banyak kegiatan yang dilakukan. (2) Pemuda Kecamatan Jagir Surabaya mengadakan lokakarya yang diikuti pemuda dari dua puluh negara. (3) Kegiatan Lokakarya Internasional tersebut membahas peran pemuda dalam mencegah pencemaran. (4) Hadir dalam kegiatan tersebut Menteri Pemuda dan Olahraga Republik Indonesia. (5) Dalam sambutannya Menpora menegaskan pentingnya pemuda sebagai penggerak bangsa.\n\nPenulisan huruf kapital yang salah terdapat pada kalimat nomor …", opsi: ["(1)", "(2)", "(3)", "(4)", "(5)"], kunci: 2, pembahasan: "Pada kalimat (3), 'Lokakarya Internasional' bukan nama diri/nama resmi peristiwa yang spesifik disebutkan namanya, sehingga seharusnya ditulis huruf kecil: 'lokakarya internasional'." },
  { id: "PBM-6", subtes: "PBM", nomor: 6, bacaan: PBM_TEKS_2, pertanyaan: "Kata yang harus dihilangkan pada kalimat (5) adalah …", opsi: ["Dari", "Dinilai", "Dengan", "Untuk", "Setara"], kunci: 0, pembahasan: "Frasa 'institusi dari pendidikan formal' tidak efektif; kata 'dari' harus dihilangkan menjadi 'institusi pendidikan formal'." },
  { id: "PBM-7", subtes: "PBM", nomor: 7, bacaan: PBM_TEKS_2, pertanyaan: "Kata 'daya' dalam kalimat (1) seharusnya …", opsi: ["dihilangkan", "didahului kata semua", "diikuti kata upaya", "dibiarkan saja (sudah benar)", "diganti kata potensi"], kunci: 4, pembahasan: "Dalam konteks pendidikan anak didik, kata yang tepat dan lazim digunakan adalah 'potensi' ('mengoptimalkan potensi anak didik')." },
  { id: "PBM-8", subtes: "PBM", nomor: 8, bacaan: PBM_TEKS_2, pertanyaan: "Kalimat (2) perlu disempurnakan dengan cara …", opsi: ["menambahkan kata pada sebelum saat", "menghilangkan kata yang", "mengganti kata dengan dengan secara", "menghilangkan kata pada", "menyingkat kata tidak menjadi tak"], kunci: 3, pembahasan: "Verba transitif 'memicu' langsung diikuti objek tanpa preposisi 'pada', sehingga kata 'pada' setelah 'memicu' harus dihilangkan." },
  { id: "PBM-9", subtes: "PBM", nomor: 9, bacaan: PBM_TEKS_2, pertanyaan: "Agar sesuai dengan konteks bacaan, pernyataan yang paling tepat untuk melengkapi kalimat (6) adalah …", opsi: ["memungkinkan mengubah kurikulum", "cukup responsif terhadap tuntutan zaman", "adaptif sesuai dengan zaman sekarang", "siap menghadapi tuntutan era 4.0", "memasukan kurikulum pendidikan keterampilan"], kunci: 1, pembahasan: "Kontras dengan 'paradigma pendidikan sudah bergeser mengikuti perkembangan zaman', maka sistem pendidikan belum 'cukup responsif terhadap tuntutan zaman'." },
  { id: "PBM-10", subtes: "PBM", nomor: 10, pertanyaan: "(1) Kerja sama sekolah satu dengan sekolah lainnya menjadi hal yang sangat penting. (2) Apalagi untuk mengelola kegiatan ekstra kurikuler yang sangat beragam. (3) Sekolah harus menyiapkan infrastruktur yang sangat banyak karena banyaknya kegiatan. (4) Dengan cara itu, tanggung jawab pengadaannya menjadi lebih ringan. (5) Jadi, hubungan antarsekolah harus terjalin baik.\n\nPenulisan kata bercetak tebal yang salah terdapat pada kalimat nomor … (Kata: (1) Kerja sama, (2) ekstra kurikuler, (3) infrastruktur, (4) tanggung jawab, (5) antarsekolah)", opsi: ["(1)", "(2)", "(3)", "(4)", "(5)"], kunci: 1, pembahasan: "Bentuk baku menurut KBBI adalah serangkai: 'ekstrakurikuler', bukan dipisah 'ekstra kurikuler'." },
  { id: "PBM-11", subtes: "PBM", nomor: 11, bacaan: PBM_TEKS_3, pertanyaan: "Kata yang paling tepat menggantikan 'meninjau' dalam kalimat (2) adalah …", opsi: ["membaca", "meneliti", "mengamati", "menelaah", "melihat"], kunci: 3, pembahasan: "Dalam konteks artikel ilmiah, padanan kata paling tepat untuk 'meninjau' (review) adalah 'menelaah'." },
  { id: "PBM-12", subtes: "PBM", nomor: 12, bacaan: PBM_TEKS_3, pertanyaan: "Pernyataan yang paling tepat untuk melengkapi kalimat (3) adalah …", opsi: ["berbagai dampak", "penyakit yang muncul sebagai akibat", "penyakit tropis", "kebutuhan mendesak", "berbagai akibat fatal"], kunci: 0, pembahasan: "Sesuai kalimat (1) dan (7), topik yang dibahas adalah 'dampak' perubahan iklim terhadap malaria dan NTD, sehingga frasa yang tepat adalah 'berbagai dampak'." },
  { id: "PBM-13", subtes: "PBM", nomor: 13, bacaan: PBM_TEKS_3, pertanyaan: "Apa judul yang paling tepat untuk teks tersebut?", opsi: ["Malaria dan Penyakit Tropis Terabaikan (NTD)", "Kurangnya Pemahaman akan Bahaya Perubahan Iklim", "Penyebaran Malaria dan Penyakit Tropis Terabaikan", "Pergeseran Prevalensi dan Perubahan Penyakit Menular", "Dampak Perubahan Iklim terhadap Penyakit Menular"], kunci: 4, pembahasan: "Judul yang mencakup keseluruhan isi teks secara ringkas dan representatif adalah 'Dampak Perubahan Iklim terhadap Penyakit Menular'." },
  { id: "PBM-14", subtes: "PBM", nomor: 14, bacaan: PBM_TEKS_3, pertanyaan: "Kalimat manakah yang paling efektif sebagai hasil penggabungan kalimat (4) dan (5)?", opsi: ["Temuan itu menyoroti pergeseran dalam prevalensi, kejadian, jangkauan, dan intensitas malaria dan sejumlah NTD yang mungkin terparah pada masyarakat terdampak perubahan iklim secara tidak proporsional.", "Temuan itu menyoroti pergeseran dalam prevalensi, kejadian, jangkauan, dan intensitas malaria dan sejumlah NTD mungkin terparah pada masyarakat terdampak perubahan iklim secara tidak proporsional.", "Temuan itu menyoroti pergeseran dalam prevalensi, kejadian, jangkauan, dan intensitas malaria dan sejumlah NTD mungkin yang terparah pada masyarakat terdampak perubahan iklim secara tidak proporsional.", "Temuan itu menyoroti pergeseran dalam prevalensi, kejadian, jangkauan, dan intensitas malaria dan sejumlah NTD pada masyarakat terdampak perubahan iklim secara tidak proporsional yang mungkin terparah.", "Temuan itu menyoroti pergeseran dalam prevalensi, kejadian, jangkauan, dan intensitas malaria dan sejumlah NTD masyarakat terdampak perubahan iklim secara tidak proporsional mungkin yang terparah."], kunci: 0, pembahasan: "Penggabungan dengan konjungsi perluasan 'yang' pada opsi A menghasilkan struktur kalimat majemuk bertingkat yang paling jelas dan efektif." },
  { id: "PBM-15", subtes: "PBM", nomor: 15, bacaan: PBM_TEKS_3, pertanyaan: "Apa informasi utama kalimat (1)?", opsi: ["Penelitian terbaru menunjukkan adanya kebutuhan mendesak penelitian dan bukti dampak perubahan iklim terhadap malaria dan penyakit tropis terabaikan (NTD).", "Penelitian terbaru menunjukkan kebutuhan mendesak penelitian dan bukti dampak perubahan iklim terhadap malaria dan penyakit tropis terabaikan (NTD).", "Penelitian terbaru menunjukkan adanya kebutuhan penelitian dan bukti dampak perubahan iklim terhadap malaria dan penyakit tropis terabaikan (NTD).", "Penelitian terbaru menunjukkan adanya kebutuhan terhadap penelitian dan bukti dampak perubahan iklim terhadap malaria dan penyakit tropis terabaikan (NTD).", "Penelitian terbaru menunjukkan kebutuhan mendesak terhadap penelitian dan bukti dampak perubahan iklim terhadap malaria dan penyakit tropis terabaikan (NTD)."], kunci: 4, pembahasan: "Inti kalimat (1) merangkum S-P-O secara ringkas tanpa kata mubazir 'adanya', seperti pada opsi E." },
  { id: "PBM-16", subtes: "PBM", nomor: 16, bacaan: PBM_TEKS_4, pertanyaan: "Penulisan kata bercetak tebal yang salah pada teks tersebut terdapat pada kalimat nomor … (Kata: (1) kompleksitas, (2) menganalisis, (3) sistem & real-time, (4) resiko, (6) respons)", opsi: ["(1)", "(2)", "(3)", "(4)", "(6)"], kunci: 3, pembahasan: "Pada kalimat (4), penulisan kata 'resiko' tidak baku; bentuk baku sesuai KBBI adalah 'risiko'." },
  { id: "PBM-17", subtes: "PBM", nomor: 17, bacaan: PBM_TEKS_4, pertanyaan: "Kata penghubung yang paling tepat untuk melengkapi kalimat (4) adalah …", opsi: ["untuk itu", "sementara itu", "selain itu", "sebaliknya", "selanjutnya"], kunci: 2, pembahasan: "Kalimat (4) menambahkan fungsi lain dari AI dalam keamanan siber setelah kalimat (3), sehingga konjungsi antarkalimat yang tepat adalah 'Selain itu'." },
  { id: "PBM-18", subtes: "PBM", nomor: 18, bacaan: PBM_TEKS_4, pertanyaan: "Kalimat manakah yang merupakan perbaikan kalimat (3)?", opsi: ["Menurut Williem menyatakan bahwa kemampuan AI ini memungkinkan sistem untuk mendeteksi potensi serangan secara real-time dan bahkan memprediksi ancaman sebelum terjadi.", "Williem menyatakan bahwa kemampuan AI ini memungkinkan sistem untuk mendeteksi potensi serangan secara real-time dan bahkan memprediksi ancaman sebelum terjadi.", "Williem menyatakan, kemampuan AI ini memungkinkan sistem untuk mendeteksi potensi serangan secara real-time dan bahkan memprediksi ancaman sebelum terjadi.", "Menurut Williem, kemampuan AI ini memungkinkan sistem untuk mendeteksi potensi serangan secara real-time dan bahkan memprediksi ancaman sebelum terjadi.", "Menurut Williem menyatakan, bahwa kemampuan AI ini memungkinkan sistem untuk mendeteksi potensi serangan secara real-time dan bahkan memprediksi ancaman sebelum terjadi."], kunci: 1, pembahasan: "Kalimat (3) rancu karena memakai 'Menurut' sekaligus 'menyatakan'. Menghilangkan 'Menurut' dan menambahkan 'bahwa' pada opsi B menjadikannya efektif." },
  { id: "PBM-19", subtes: "PBM", nomor: 19, bacaan: PBM_TEKS_4, pertanyaan: "Kalimat manakah yang maknanya sama dengan kalimat (1)?", opsi: ["AI dalam keamanan siber menjadi semakin penting seiring dengan ancaman dan kompleksitas serangan digital yang meningkat.", "Ancaman dan kompleksitas serangan digital meningkat sehingga AI dalam keamanan siber menjadi semakin penting.", "Meningkatnya ancaman dan kompleksitas serangan digital menyebabkan AI dalam keamanan siber menjadi semakin penting.", "Seiring dengan meningkatnya ancaman dan kompleksitas serangan digital, AI dalam keamanan siber menjadi semakin penting.", "Seiring dengan meningkatnya ancaman dan kompleksitas serangan digital, akibatnya AI dalam keamanan siber menjadi semakin penting."], kunci: 3, pembahasan: "Opsi D merupakan inversi keterangan waktu/keadaan ('Seiring dengan meningkatnya...') dari kalimat (1) yang mempertahankan makna persis sama." },
  { id: "PBM-20", subtes: "PBM", nomor: 20, pertanyaan: "Perhatikan kalimat berikut.\n(1) Teknologi rumah lipat dan rumah modular volumetrik kini sedang disiapkan.\n(2) Dari aspek waktu, teknologi konstruksi yang mampu membangun rumah dalam waktu cepat akan berpengaruh terhadap biaya yang lebih efisien.\n(3) Inovasi itu perlu diimplementasikan untuk pembangunan rumah yang lebih cepat.\n(4) Menurut beberapa ahli teknologi, rumah saat ini sudah bisa dibangun paling lama 15 hari.\n(5) Tidak tertutup kemungkinan, penerapan kedua teknologi itu meniru penerapan teknologi rumah tesla.\n\nJika lima kalimat tersebut disusun menjadi paragraf, urutan kalimat yang tepat adalah …", opsi: ["2, 1, 3, 4, 5", "2, 3, 4, 5, 1", "2, 4, 5, 1, 3", "2, 5, 1, 3, 4", "2, 5, 3, 1, 4"], kunci: 0, pembahasan: "Kalimat (2) membuka gagasan umum tentang efisiensi waktu konstruksi, dilanjutkan contoh teknologi (1), urgensi implementasi (3), fakta waktu saat ini (4), dan kemungkinan pengembangan (5)." }
];

const SOAL_PK = [
  {
    id: "PK-1",
    subtes: "PK",
    nomor: 1,
    type: "isian",
    pertanyaan: "Jika 4 ÷ ½ = √t, nilai t sama dengan …",
    kunciIsian: "64",
    pembahasan: "4 ÷ ½ = 4 × 2 = 8. Karena √t = 8, maka t = 8² = 64."
  },
  {
    id: "PK-2",
    subtes: "PK",
    nomor: 2,
    type: "isian",
    pertanyaan: "Titik T(2, 17) terletak pada grafik fungsi f(x) = x² − rx + 33. Nilai r sama dengan …",
    kunciIsian: "10",
    pembahasan: "Substitusi x = 2 dan f(2) = 17: 17 = 2² − 2r + 33 → 17 = 37 − 2r → 2r = 20 → r = 10."
  },
  {
    id: "PK-3",
    subtes: "PK",
    nomor: 3,
    pertanyaan: "Sembilan bilangan, yaitu 2, 4, 8, 3, 6, 5, 7, 8, dan 4, diurutkan dari yang terbesar hingga terkecil. Jika u dan t secara berturut-turut merepresentasikan bilangan pada posisi ke-3 dan ke-8 setelah diurutkan, nilai (2 × u) − t sama dengan …",
    opsi: ["14", "13", "12", "11", "10"],
    kunci: 3,
    pembahasan: "Urutan terbesar ke terkecil: 8, 8, 7, 6, 5, 4, 4, 3, 2. Posisi ke-3 (u) = 7 dan posisi ke-8 (t) = 3. Maka (2 × 7) − 3 = 14 − 3 = 11."
  },
  {
    id: "PK-4",
    subtes: "PK",
    nomor: 4,
    svgType: "pk_grid_persegi",
    pertanyaan: "Banyaknya persegi pada bangun datar di atas adalah …",
    opsi: ["8", "10", "12", "14", "20"],
    kunci: 2,
    pembahasan: "Persegi 1×1 berjumlah 10 buah (4 di blok atas-kiri, 4 di blok bawah-kiri, 2 di blok bawah-kanan) ditambah persegi 2×2 berjumlah 2 buah (blok atas-kiri dan blok bawah-kiri) = 12 persegi."
  },
  {
    id: "PK-5",
    subtes: "PK",
    nomor: 5,
    pertanyaan: "Untuk setiap bilangan bulat x, didefinisikan:\n[x) = (x + 3)/2, jika x ganjil;\n[x) = (2x + 2)/2, jika x genap taknegatif;\n[x) = 2x² + 1, jika x genap negatif.\n\nNilai [1 − [2)) sama dengan …",
    opsi: ["-7", "3", "4", "8", "9"],
    kunci: 4,
    pembahasan: "Untuk x = 2 (genap taknegatif): [2) = (2(2) + 2)/2 = 3. Maka 1 − [2) = 1 − 3 = −2 (genap negatif). Sehingga [−2) = 2(−2)² + 1 = 8 + 1 = 9."
  },
  {
    id: "PK-6",
    subtes: "PK",
    nomor: 6,
    pertanyaan: "Grafik fungsi f(x) = 2x² − x − 1 dan g(x) = x² − 3x + 7 berpotongan di dua titik berbeda, yaitu K(a, b) dan L(c, d). Garis m melalui kedua titik tersebut.\nJika b > d, nilai a sama dengan …",
    opsi: ["-4", "-2", "0", "2", "4"],
    kunci: 0,
    pembahasan: "2x² − x − 1 = x² − 3x + 7 → x² + 2x − 8 = 0 → (x + 4)(x − 2) = 0, sehingga x = −4 atau x = 2. Untuk x = −4, y = 35; untuk x = 2, y = 5. Karena b > d, maka K(a, b) = (−4, 35), jadi a = −4."
  },
  {
    id: "PK-7",
    subtes: "PK",
    nomor: 7,
    pertanyaan: "Berdasarkan informasi pada soal nomor 6 (garis m melalui K(−4, 35) dan L(2, 5)), gradien garis m adalah …",
    opsi: ["−5", "−1/5", "1", "1/5", "5"],
    kunci: 0,
    pembahasan: "Gradien m = (y₂ − y₁)/(x₂ − x₁) = (5 − 35)/(2 − (−4)) = −30/6 = −5."
  },
  {
    id: "PK-8",
    subtes: "PK",
    nomor: 8,
    pertanyaan: "Jika garis y = px + q tegak lurus pada garis m (dari soal nomor 7) dan melalui titik (1, 1), nilai p + q sama dengan …",
    opsi: ["−5", "−1", "−3/5", "3/5", "1"],
    kunci: 4,
    pembahasan: "Karena tegak lurus garis m (gradien −5), maka p = 1/5. Melalui (1, 1) → 1 = (1/5)(1) + q → q = 4/5. Jadi p + q = 1/5 + 4/5 = 1."
  },
  {
    id: "PK-9",
    subtes: "PK",
    nomor: 9,
    svgType: "pk_segitiga_klm",
    pertanyaan: "Suatu limas dengan volume 30 memiliki alas berupa daerah segitiga KLM dengan koordinat K(2, 3), L(8, 3), dan M(6, 8).\nJarak antara titik M dan garis KL sama dengan …",
    opsi: ["√41", "6", "3√29", "5", "3"],
    kunci: 3,
    pembahasan: "Garis KL terletak pada garis horizontal y = 3. Jarak titik M(6, 8) ke garis y = 3 adalah |8 − 3| = 5."
  },
  {
    id: "PK-10",
    subtes: "PK",
    nomor: 10,
    svgType: "pk_segitiga_klm",
    pertanyaan: "Luas daerah segitiga KLM sama dengan …",
    opsi: ["9", "15", "3√29", "18", "3√41"],
    kunci: 1,
    pembahasan: "Panjang alas KL = 8 − 2 = 6 dan tinggi = 5. Luas segitiga KLM = ½ × 6 × 5 = 15."
  },
  {
    id: "PK-11",
    subtes: "PK",
    nomor: 11,
    svgType: "pk_segitiga_klm",
    pertanyaan: "Tinggi limas tersebut sama dengan …",
    opsi: ["2", "(30/41)√41", "(20/29)√29", "6", "10"],
    kunci: 3,
    pembahasan: "Volume = ⅓ × Luas alas × t → 30 = ⅓ × 15 × t → 30 = 5t → t = 6."
  },
  {
    id: "PK-12",
    subtes: "PK",
    nomor: 12,
    pertanyaan: "Di antara pilihan berikut yang merupakan faktor persekutuan dari (49² + 49) dan (12² − 2²) adalah …\n(1) 10\n(2) 14\n(3) 35\n(4) 50",
    opsi: ["(1), (2), dan (3) SAJA", "(1) dan (3) SAJA", "(2) dan (4) SAJA", "(4) SAJA", "SEMUA PILIHAN"],
    kunci: 0,
    pembahasan: "49² + 49 = 49 × 50 = 2.450. 12² − 2² = 144 − 4 = 140. FPB(2.450, 140) = 70. Faktor dari 70 pada pilihan adalah 10, 14, dan 35. Jadi (1), (2), dan (3) saja."
  },
  {
    id: "PK-13",
    subtes: "PK",
    nomor: 13,
    pertanyaan: "Fungsi p memenuhi 8/(x − 1) < p(x) < 3x untuk x ≥ 2.\nDi antara pilihan berikut, nilai p di x = 3 yang TIDAK MUNGKIN adalah …\n(1) 30\n(2) 20\n(3) 3\n(4) 10",
    opsi: ["(1), (2), dan (3) SAJA", "(1) dan (3) SAJA", "(2) dan (4) SAJA", "(4) SAJA", "SEMUA PILIHAN"],
    kunci: 4,
    pembahasan: "Untuk x = 3: 8/(3 − 1) < p(3) < 3(3) → 4 < p(3) < 9. Keempat nilai (30, 20, 3, dan 10) berada di luar interval (4, 9), sehingga semuanya tidak mungkin."
  },
  {
    id: "PK-14",
    subtes: "PK",
    nomor: 14,
    pertanyaan: "Jika 0° < β < 90° dan sin(β) = 6/7, di antara pilihan berikut, yang benar adalah …\n(1) tan(β) = 7/√13\n(2) cos(90° − β) = 6/7\n(3) 1/cos(β) = 6/√13\n(4) sin(β) > cos(β)",
    opsi: ["(1), (2), dan (3) SAJA", "(1) dan (3) SAJA", "(2) dan (4) SAJA", "(4) SAJA", "SEMUA PILIHAN"],
    kunci: 2,
    pembahasan: "Dengan sin(β) = 6/7 di kuadran I, sisi samping = √(7² − 6²) = √13, sehingga cos(β) = √13/7. Pernyataan (2) cos(90° − β) = sin(β) = 6/7 (benar), dan (4) 6/7 > √13/7 (benar)."
  },
  {
    id: "PK-15",
    subtes: "PK",
    nomor: 15,
    pertanyaan: "Daerah lingkaran dengan pusat A dan jari-jari 9 memiliki luas L₁. Titik B terletak di dalam daerah lingkaran tersebut sehingga luas daerah lingkaran dengan pusat B dan jari-jari BA adalah L₂.\nBerdasarkan informasi yang diberikan, manakah hubungan antara kuantitas P dan Q berikut yang benar?",
    tableData: {
      headers: ["P", "Q"],
      rows: [["L₂ / L₁", "1 / 2"]]
    },
    opsi: ["Kuantitas P lebih dari Q.", "Kuantitas P kurang dari Q.", "Kuantitas P sama dengan Q.", "Tidak dapat ditentukan hubungan antara kuantitas P dan Q."],
    kunci: 3,
    pembahasan: "Karena titik B berada di dalam lingkaran A, panjang jari-jari BA memenuhi 0 < BA < 9. Nilai L₂/L₁ = (BA/9)² bisa lebih kecil, sama dengan, atau lebih besar dari 1/2."
  },
  {
    id: "PK-16",
    subtes: "PK",
    nomor: 16,
    pertanyaan: "Untuk setiap bilangan bulat f, g, h, i, j, dan k, didefinisikan:\n[f  k | g  h]^(i,j) = ((f + g) × h) − (i − j) + k.\nDiketahui u merupakan suatu bilangan genap positif. Manakah hubungan antara kuantitas P dan Q berikut yang benar?",
    tableData: {
      headers: ["P", "Q"],
      rows: [["[2  u² | 2  u]^(4,7)", "7"]]
    },
    opsi: ["Kuantitas P lebih dari Q.", "Kuantitas P kurang dari Q.", "Kuantitas P sama dengan Q.", "Tidak dapat ditentukan hubungan antara kuantitas P dan Q."],
    kunci: 0,
    pembahasan: "P = ((2 + 2) × u) − (4 − 7) + u² = 4u + 3 + u². Karena u bilangan genap positif (u ≥ 2), nilai minimum P = 4(2) + 3 + 4 = 15 > 7. Maka P > Q."
  },
  {
    id: "PK-17",
    subtes: "PK",
    nomor: 17,
    pertanyaan: "Sistem persamaan linear x, y, dan z:\n6x + 2y + z = 7\n9x + 3y + z = 9\n3x + y = 2\nmempunyai solusi x = p, y = t, dan z = u. Manakah hubungan antara kuantitas P dan Q berikut yang benar?",
    tableData: {
      headers: ["P", "Q"],
      rows: [["12p + 4t − 3u", "0"]]
    },
    opsi: ["Kuantitas P lebih dari Q.", "Kuantitas P kurang dari Q.", "Kuantitas P sama dengan Q.", "Tidak dapat ditentukan hubungan antara kuantitas P dan Q."],
    kunci: 1,
    pembahasan: "Substitusi 3p + t = 2 ke persamaan pertama: 2(3p + t) + u = 7 → 4 + u = 7 → u = 3. Maka P = 4(3p + t) − 3u = 4(2) − 3(3) = 8 − 9 = −1 < 0 = Q."
  },
  {
    id: "PK-18",
    subtes: "PK",
    nomor: 18,
    type: "isian",
    pertanyaan: "Enam bilangan bulat positif, yaitu 9, 7, 8, 2, 3, dan p, memiliki median 6½.\nJika jangkauan dari keenam bilangan tersebut dikurangi mediannya adalah B/18, nilai B sama dengan …",
    kunciIsian: "9",
    pembahasan: "Urutan data: 2, 3, p, 7, 8, 9 → median = (p + 7)/2 = 6,5 → p = 6. Jangkauan = 9 − 2 = 7. Jangkauan − median = 7 − 6,5 = 0,5 = 9/18, sehingga B = 9."
  },
  {
    id: "PK-19",
    subtes: "PK",
    nomor: 19,
    pertanyaan: "Barisan geometri a₁, a₂, a₃, … memiliki rasio −3. Apakah a₂₀ + a₂₄ > 3333?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut.\n(1) a₁₀ < −1\n(2) a₁₀ > −5",
    opsi: [
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup",
      "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup",
      "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup",
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup",
      "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan"
    ],
    kunci: 0,
    pembahasan: "a₂₀ + a₂₄ = a₁₀(−3)¹⁰ + a₁₀(−3)¹⁴ = a₁₀(3¹⁰ + 3¹⁴). Jika (1) a₁₀ < −1, maka hasilnya pasti negatif (< 3333), cukup menjawab 'tidak'. Jika (2) a₁₀ > −5, a₁₀ bisa negatif atau positif sehingga tidak cukup."
  },
  {
    id: "PK-20",
    subtes: "PK",
    nomor: 20,
    pertanyaan: "Fungsi f dan g dengan variabel real didefinisikan sebagai f(x) = x² + rx − 3 dan g(x) = 3x² + tx untuk bilangan bulat positif r dan t tertentu.\nApakah terdapat bilangan real c sehingga f(c) = g(c)?\n(1) r + t ≤ 6\n(2) rt = 6",
    opsi: [
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup",
      "Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup",
      "DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup",
      "Pernyataan (1) SAJA cukup untuk menjawab pertanyaan dan pernyataan (2) SAJA cukup",
      "Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan"
    ],
    kunci: 0,
    pembahasan: "f(c) = g(c) → 2c² + (t − r)c + 3 = 0. Ada akar real jika D = (t − r)² − 24 ≥ 0 → |t − r| ≥ 5. Dari (1) r + t ≤ 6 (r, t ≥ 1), nilai maksimum |t − r| adalah 4 < 5, pasti tidak ada akar real (cukup). Dari (2) rt = 6, pasangan (1,6) menghasilkan |t−r|=5 (ada) sedangkan (2,3) menghasilkan 1 (tidak ada), jadi tidak cukup."
  }
];

const LBI_TEKS_1 = `Teks 1

Susu merupakan minuman bergizi tinggi yang dibutuhkan oleh balita untuk dapat tumbuh dan berkembang secara optimal. Namun, susu sering kali digolongkan sebagai minuman yang berharga cukup mahal, terutama sediaan susu yang telah mengalami berbagai proses pengolahan. Di pasaran, susu tersedia dalam bentuk minuman kemasan yang biasanya telah ditambahkan sukrosa serta zat perisa tertentu untuk memberikan variasi rasa. Kandungan gizi dalam susu sangat dipengaruhi oleh jenis ternak yang menghasilkannya, jenis makanan yang dikonsumsi ternak, dan tingkat kesehatan ternak. Setiap 100 ml susu sapi murni rata-rata dapat menghasilkan energi sekitar 259 kJ.
Umumnya, kandungan susu sapi murni menurut berat adalah 87% air, 3,7% lemak, 3,5% protein, 4,9% laktosa, 0,07% mineral, dan sisanya berupa berbagai jenis vitamin, enzim, dan lain-lain. Mineral yang terdapat dalam susu sapi murni di antaranya adalah kalsium, fosfor, natrium, besi, tembaga, dan seng. Kalsium dan fosfor merupakan mineral penting untuk pertumbuhan tulang dan gigi.
Susu juga mengandung vitamin yang larut dalam lemak, yaitu vitamin A, D, E, dan K, serta vitamin yang larut dalam air, yaitu vitamin B dan C. Selain itu, di dalam susu juga terdapat beberapa jenis enzim, seperti peroksidase, katalase, fosfatase, dan lipase. Lipase berfungsi untuk menghidrolisis lipid. Di antara enzim-enzim tersebut, peroksidase dan fosfatase umumnya digunakan sebagai indikator kecukupan pasteurisasi susu karena kedua enzim ini akan rusak pada suhu pasteurisasi, sementara vitamin, mineral, dan enzim lain tidak mengalami perubahan.`;

const LBI_TEKS_2 = `Teks 2

Dinamika fluida berkaitan dengan tegangan geser yang menggambarkan pengaruh luar terhadap fluida dan laju regangan geser yang menggambarkan gerak fluida. Laju regangan fluida merupakan perubahan kecepatan fluida per satuan jarak. Untuk aliran fluida di dalam pipa, kecepatan v(r) merupakan kecepatan partikel fluida yang berada pada posisi radial r dari pusat pipa. Jadi, laju regangan geser sama dengan dv/dr. Sebagai contoh, fluida yang mengalir di dalam pipa dengan kecepatan v(r) = v₀(R − r)/R memiliki laju regangan geser −v₀/R yang seragam.
Berdasarkan hubungan antara tegangan geser dan regangan geser, fluida dapat dibagi atas fluida Newtonian dan fluida non-Newtonian. Fluida jenis pertama dicirikan oleh rasio antara tegangan geser dan laju regangan geser yang konstan. Rasio ini dinamakan viskositas dinamis fluida. Jadi, untuk fluida Newtonian, tegangan geser sebanding dengan laju regangan geser. Fluida jenis kedua tidak memiliki sifat seperti ini. Pada fluida jenis kedua, viskositas dinamis tidak konstan, tetapi bergantung pada laju regangan geser. Atas dasar sifat hubungan antara tegangan geser dan laju regangan geser, fluida non-Newtonian terbagi atas fluida Bingham, fluida dilatan, dan fluida pseudoplastik. Gambar di bawah menunjukkan perbedaan hubungan antara tegangan geser dan laju regangan geser dari fluida Bingham dan fluida Newtonian.`;

const LBI_TEKS_3 = `Teks 3

Cacing merupakan kelompok hewan yang pada umumnya dikenal bersifat parasit karena banyak menimbulkan penyakit pada manusia dan hewan. Cacing Fasciola termasuk kelompok cacing pipih (Platyhelminthes) yang dapat menyebabkan penyakit Fascioliasis. Fascioliasis merupakan penyakit cacing hati yang menyerang organ hati sapi, kerbau, kambing, dan domba. Cacing ini berbentuk seperti daun, berwarna abu-abu kehijauan sampai kecokelatan, dan berukuran 2 hingga 3 cm.
Hewan ternak dapat terinfeksi cacing ini melalui pakan, terutama rumput yang tercemar larva cacing. Saat rumput masuk ke saluran pencernaan hewan, cacing bermigrasi dari usus ke hati. Cacing dewasa menetap di hati dan bereproduksi. Telur cacing disalurkan ke saluran empedu, kemudian masuk ke usus, dan keluar dari tubuh hewan bersama feses. Telur ini mencemari tanah dan air, selanjutnya menetas menjadi mirasidium, dan mengalami perkembangan menjadi larva serkaria pada tubuh siput air. Larva serkaria keluar dari tubuh siput dan membentuk larva metaserkaria yang menempel pada tanaman atau rumput. Jika rumput ini termakan oleh hewan ternak, larva cacing menginfeksi hewan tersebut.`;

const LBI_TEKS_5 = `Teks 5

Pelaksanaan referendum Timor-Timur pada masa pemerintahan Presiden B.J. Habibie merupakan langkah berani dan bijaksana dalam menyelesaikan permasalahan yang kompleks dan berlarut-larut. Sejak integrasi Timor-Timur ke Indonesia pada tahun 1975, banyak pengorbanan telah diberikan, termasuk subsidi yang besar dari pemerintah pusat untuk pembangunan dan kesejahteraan daerah tersebut. Namun, integrasi ini tidak pernah mendapatkan pengakuan internasional dan terus menjadi sorotan di berbagai forum dunia. Indonesia harus menghadapi kenyataan bahwa posisi negara sering kali dipojokkan oleh resolusi-resolusi PBB yang mendesak penyelesaian masalah Timor-Timur.
Opsi otonomi luas yang ditawarkan oleh Indonesia dalam perundingan tripartit sebenarnya sudah merupakan solusi yang masuk akal. Namun, pihak-pihak yang menolak integrasi tetap menginginkan referendum untuk menentukan nasib mereka, antara memilih otonomi atau kemerdekaan. Menyadari sulitnya mencapai perdamaian jika konflik terus berlanjut, pemerintah Indonesia akhirnya memilih untuk menyetujui pelaksanaan jajak pendapat.
Referendum berlangsung pada 30 Agustus 1999 dan hasilnya menunjukkan bahwa mayoritas rakyat Timor-Timur, sebesar 78,5%, memilih kemerdekaan. Setelah referendum, meskipun terjadi kekerasan, Indonesia dengan bijaksana menyetujui pengiriman pasukan multinasional demi menjaga perdamaian. Sikap ini menunjukkan komitmen Indonesia untuk menghormati hak asasi manusia dan memenuhi tanggung jawab internasionalnya.
Dengan menerima hasil referendum, pemerintah Habibie memberikan contoh bahwa Indonesia adalah negara yang demokratis, menghargai hak setiap bangsa untuk merdeka, serta berperan sebagai anggota masyarakat internasional yang bertanggung jawab.`;

const LBI_TEKS_6 = `Teks 6

Beras merupakan komoditas pangan utama di Indonesia dengan permintaan yang inelastis sehingga menarik bagi pemodal besar. Ketika harga beras naik, pendapatan mereka akan meningkat. Hal ini disebabkan beras merupakan salah satu bahan pokok sehingga jumlah konsumsi beras tidak terlalu berubah walaupun harganya naik.
Namun, petani kecil pada umumnya tidak merasakan manfaat dari kenaikan harga beras. Mereka sering terpaksa segera menjual hasil panennya demi modal untuk musim tanam berikutnya. Ketika masa panen terlambat, para petani kehabisan stok beras dan tidak bisa merasakan keuntungan dari kenaikan harga.
Untuk mengatasi lonjakan harga, pemerintah biasanya melakukan impor beras. Namun, impor yang tidak tepat waktu dapat merugikan petani domestik karena pasar dalam negeri dibanjiri beras impor saat panen berlangsung. Impor beras terus-menerus bukanlah solusi jangka panjang bagi ketahanan pangan. Solusi yang lebih berkelanjutan adalah meningkatkan produktivitas di tingkat petani sehingga mereka memiliki kendali yang lebih besar atas produksi mereka.
Petani padi organik, yang sarana produksinya mandiri, memiliki situasi yang berbeda. Mereka memiliki produktivitas yang lebih tinggi daripada petani padi konvensional. Rata-rata produktivitas padi konvensional adalah 5,5 ton per hektare, sementara sawah organik di Tasikmalaya mencapai 8 ton per hektare, bahkan hingga 13 ton per hektare di Wonogiri. Dengan memproduksi pupuk kompos sendiri, petani organik tak perlu bergantung pada pupuk bersubsidi dan lebih berdaulat atas sarana produksinya. Selain itu, beras organik mereka kini tergolong beras premium di pasar ritel sehingga memberikan nilai tambah yang lebih tinggi.`;

const LBI_TEKS_7 = `Teks 7

Badai atau angin topan di Indonesia adalah bencana alam yang dapat menimbulkan kerusakan besar serta ancaman bagi kehidupan manusia. Fenomena ini diakibatkan oleh ketidakseimbangan tekanan udara di atmosfer dan dipicu oleh suhu permukaan air laut yang tinggi dan kelembaban udara sebagai sumber energi penggerak badai. Dengan kecepatan angin mencapai 250 kilometer per jam, badai tidak hanya menghancurkan infrastruktur, tetapi juga menyebabkan korban jiwa yang signifikan.
Faktor hidrometeorologi, seperti kelembaban udara dan perubahan suhu di atmosfer, berperan besar dalam pembentukan badai. Proses kondensasi uap air menghasilkan energi panas yang terakumulasi dan menciptakan angin kencang, kilat, dan hujan lebat. Oleh karena itu, perubahan iklim global meningkatkan suhu permukaan laut sehingga memperbesar potensi badai yang lebih sering dan dahsyat.
Upaya mitigasi untuk mengurangi dampak badai menjadi sangat penting. Teknologi pemantauan cuaca, seperti satelit dan radar, dapat digunakan untuk mendeteksi potensi badai sejak dini. Selain itu, edukasi masyarakat tentang tanda-tanda awal badai dan tindakan penyelamatan dapat menyelamatkan banyak nyawa. Adaptasi juga diperlukan, seperti pembangunan infrastruktur yang tahan badai dan pengelolaan wilayah pesisir dengan bijak.
Dengan langkah-langkah mitigasi dan adaptasi yang tepat, dampak buruk badai dapat diminimalkan. Badai adalah fenomena yang tidak dapat dihindari, tetapi kerugiannya dapat ditekan melalui kesiapan dan kesadaran masyarakat serta pemerintah.`;

const LBI_TEKS_8 = `Teks 8

Aku membayangkan bagaimana jika orang seperti aku menjadi tokoh dalam sebuah novel, aku merasa hatiku sebesar antariksa. Kita semua adalah pemeran utama dalam cerita hidup kita. Aku merasa bahwa genre hidupku adalah inspiratif.
"Nak, ibu sayang kamu. Ibu pengin kamu ikut." Itu kata terakhir yang ibu bilang kepadaku di ranjang rumah sakit sebulan yang lalu.
Aku harus menghemat uang yang tersisa hanya untuk membeli segenggam nasi sebagai makanan sehari-hari. Aku berharap akan ada perjalanan cerita yang membawaku dari titik nol menuju kesuksesan. Aku percaya bahwa aku bakal diberkahi keberuntungan yang akan membuatku melonjak. Aku merasakannya.
Rasa-rasa bukanlah perihal yang dipercayai ayah. Almarhum bakal bilang, "Manusia diberi akal untuk mikir." Tapi aku tetap pakai rasa. Perasaanku membubung jika aku beradu pandang dengan orang asing dan berbagi senyuman. Rasanya, senyuman yang terbalas itu memengaruhi suasana hariku. Aku menghitung berapa kali aku berinteraksi dengan ramah setiap hari sebagai pencapaian. Hal itu menguatkan keyakinanku bahwa aku orang yang baik meskipun aku belum mampu derma pakai uang.
Sayang, suasana di dalam bus ini terasa dingin. Selain karena AC yang membuat pegangan besi berkaratnya berembun dan bulu kursinya tidak menyerap panas tubuh. Aku memaksa bertatapan dengan orang-orang, tetapi mereka semua mengalihkan pandangan. Bahkan, ada seseorang pramugari bus yang mencibir padaku. Dia tidak perlu mengikuti standar penampilan seorang pramugari di pesawat.
Meski begitu, aku tidak bisa menyangkal bahwa banyak pegawai di pekerjaan yang dianggap tidak elite, seperti petugas kebersihan di toilet mal atau kasir minimarket, yang memiliki penampilan menarik. Apakah seharusnya aku mempersiapkan diri untuk pekerjaan semacam itu saja? Apakah aku harus mengubur keyakinanku akan kesuksesan besar di masa depan?`;

const LBI_TEKS_9 = `Teks 9

Pengelolaan hutan mangrove yang dipadukan dengan budi daya perikanan dikenal dengan istilah silvofishery atau wanamina (wana = hutan; mina = ikan). Konsep wanamina memadukan jasa ekosistem hutan mangrove untuk meningkatkan produktivitas budi daya perikanan. Konsep ini sejalan dengan prinsip ekonomi biru (blue economy). Wanamina memiliki dua konsep, yaitu konsep lama dan konsep baru. Konsep lama disebut Low External Input Sustainable Aquaculture (LEISA) yang mengandalkan monokultur yang menghasilkan produksi rendah secara ekonomi maupun ekologi. Di lain pihak, konsep baru disebut sistem Integrated Multi Trophic Aquaculture (IMTA) yang mengandalkan polikultur sehingga produksi perikanan dan jasa ekosistem menjadi tinggi.
Dalam konsep LEISA, mangrove dibiarkan tumbuh secara tidak beraturan di daerah tambak sehingga menghambat pertumbuhan budi daya tambak karena tajuk-tajuknya menghalangi masuknya cahaya ke dasar air dan mengakibatkan asupan O₂ yang rendah. Adapun dalam konsep IMTA, tempat tumbuhnya mangrove diatur dengan baik sehingga terdapat area yang cukup luas untuk masuknya cahaya matahari ke permukaan perairan. Dalam konsep ini, mangrove ditanam seperti pagar yang mengelilingi tambak atau ditanam secara berkelompok di dalam tambak. Konsep ini dapat mencegah abrasi dan menyediakan ruang untuk sedimentasi sehingga kesuburan ekosistem mangrove lebih terjaga. Pada konsep IMTA juga dilakukan wanamina polikultur sehingga menghasilkan beragam hasil panen, seperti ikan, udang, kepiting, kerang, dan rumput laut yang meningkatkan potensi ekonomi petambak.
(Diadaptasi dari berbagai sumber)`;

const LBI_TEKS_10 = `Teks 10

"There's no such thing as a free lunch" (tidak pernah ada makan siang gratis), begitu salah satu prinsip dasar dalam ekonomi yang diyakini para ekonom. Prinsip ini menggambarkan bahwa setiap kegiatan (kebijakan) memiliki implikasi beban yang harus diantisipasi, termasuk program pelayanan pemeriksaan kesehatan gratis yang direncanakan pemerintah suatu negara, misalnya kebutuhan anggaran program tersebut hingga Rp 450 triliun per tahun atau sekitar 2 persen dari PDB yang bisa menimbulkan kekhawatiran terkait keberlanjutan fiskal.
Pemerintah negara tersebut memproyeksikan pelebaran defisit anggaran tahun 2025 menjadi 2,45—2,8 persen dari PDB, naik dari 2,29 persen pada tahun 2024. Pelebaran ini terutama dipicu oleh berbagai program sosial pemerintah baru, termasuk program pemeriksaan kesehatan gratis. Lembaga pemeringkat Fitch Ratings memperingatkan bahwa pembiayaan program ini dapat meningkatkan utang pemerintah dan berisiko menurunkan peringkat kredit negara itu. Penurunan peringkat kredit berpotensi mempersempit likuiditas, meningkatkan suku bunga pinjaman, dan memperlambat pertumbuhan ekonomi yang pada akhirnya dapat menurunkan kesejahteraan masyarakat.
Meskipun demikian, pemerintah tersebut perlu menyeimbangkan antara respons pasar dan kebutuhan domestik. Pendapat investor asing tidak seharusnya mendikte kebijakan, tetapi dapat menjadi masukan untuk memastikan kebijakan tetap disiplin dan berkelanjutan. Dengan pengelolaan fiskal yang bijak, program-program seperti itu dapat memberikan manfaat sosial tanpa menimbulkan risiko besar terhadap stabilitas ekonomi atau sinyal negatif bagi pasar.
(Diadaptasi dari https://www.kompas.com/)`;

const SOAL_LBI = [
  { id: "LBI-1", subtes: "LBI", nomor: 1, bacaan: LBI_TEKS_1, pertanyaan: "Simbol salah satu mineral yang terkandung dalam susu sesuai dengan bacaan di atas adalah …", opsi: ["F", "N", "Be", "Cu", "Se"], kunci: 3, pembahasan: "Mineral yang disebutkan dalam bacaan adalah kalsium (Ca), fosfor (P), natrium (Na), besi (Fe), tembaga (Cu), dan seng (Zn). Simbol yang sesuai adalah Cu (tembaga)." },
  { id: "LBI-2", subtes: "LBI", nomor: 2, bacaan: LBI_TEKS_1, pertanyaan: "Menurut bacaan, senyawa karbohidrat yang terdapat dalam susu sapi murni adalah …", opsi: ["amilum", "selulosa", "sukrosa", "laktosa", "vitamin"], kunci: 3, pembahasan: "Teks menyebutkan susu sapi murni mengandung 4,9% laktosa (gula susu/karbohidrat), sedangkan sukrosa ditambahkan pada minuman kemasan." },
  { id: "LBI-3", subtes: "LBI", nomor: 3, bacaan: LBI_TEKS_1, pertanyaan: "Pernyataan yang benar tentang peroksidase dan lipase yang terdapat dalam susu adalah …", opsi: ["Peroksidase dapat menghidrolisis molekul lemak dalam susu", "Lipase merupakan enzim yang terdenaturasi pada suhu pasteurisasi susu", "Peroksidase akan mengalami perubahan warna pada suhu pasteurisasi susu", "Lipase dalam susu akan menghidrolisis molekul laktosa menjadi asam karboksilat", "peroksidase dan lipase merupakan protein yang berfungsi sebagai biokatalisator"], kunci: 4, pembahasan: "Peroksidase dan lipase adalah enzim; secara biokimia, enzim merupakan protein yang berfungsi sebagai biokatalisator." },
  { id: "LBI-4", subtes: "LBI", nomor: 4, bacaan: LBI_TEKS_1, pertanyaan: "Pemanasan susu pada suhu yang sedikit lebih tinggi dari suhu pasteurisasi mengakibatkan …", opsi: ["Hidrolisis molekul lemak sehingga susu menjadi asam lemak dan gliserol", "Denaturasi sebagian besar protein dan enzim sehingga menurunkan kualitas susu", "Katabolisme susu sehingga memperkecil kandungan energinya", "Penurunan kadar kalsium dan fosfor sehingga menurunkan gizi susu", "Degradasi vitamin dalam susu sehingga menimbulkan bau tidak sedap"], kunci: 1, pembahasan: "Pemanasan melebihi suhu pasteurisasi akan merusak (mendenaturasi) protein dan enzim yang sensitif panas sehingga menurunkan kualitas susu." },
  { id: "LBI-5", subtes: "LBI", nomor: 5, bacaan: LBI_TEKS_2, svgType: "lbi_fluida", pertanyaan: "Fluida Bingham mengalir dengan kelajuan geser tidak nol ketika nilai tegangan geser σ yang bekerja pada fluida …", opsi: ["σ = 0", "σ > 0", "σ < 0", "σ > σ₀", "σ < σ₀"], kunci: 3, pembahasan: "Pada grafik, kurva Fluida Bingham baru memiliki laju regangan geser (s > 0) setelah tegangan geser melebihi tegangan luluh σ₀ (σ > σ₀)." },
  { id: "LBI-6", subtes: "LBI", nomor: 6, bacaan: LBI_TEKS_2, svgType: "lbi_fluida", pertanyaan: "Kecepatan partikel fluida di pusat pipa dari fluida yang laju regangan gesernya disebutkan dalam bacaan sama dengan …", opsi: ["v₀(R − r)/R", "−v₀/R", "v₀²/R", "v₀/R", "v₀"], kunci: 4, pembahasan: "Di pusat pipa, posisi radial r = 0. Substitusi ke v(r) = v₀(R − r)/R menghasilkan v(0) = v₀(R − 0)/R = v₀." },
  { id: "LBI-7", subtes: "LBI", nomor: 7, bacaan: LBI_TEKS_2, svgType: "lbi_fluida", pertanyaan: "Pernyataan yang menunjukkan perbedaan fluida Bingham dengan fluida Newtonian yang benar adalah …", opsi: ["Fluida Bingham mengalir dengan laju regangan tidak nol meskipun tegangan geser yang diberikan kecil", "Fluida Bingham memiliki viskositas dinamis yang membesar seiring dengan membesarnya tegangan geser yang diberikan", "Fluida Bingham mengalir dengan laju regangan konstan jika tegangan geser yang diberikan sama dengan σ₀", "Fluida Bingham memiliki viskositas dinamis yang konstan jika tegangan geser yang diberikan lebih dari σ₀", "Fluida Bingham mengalir dengan laju regangan tidak nol hanya jika tegangan geser yang diberikan kurang dari σ₀"], kunci: 3, pembahasan: "Dari grafik garis lurus Fluida Bingham untuk σ > σ₀, kemiringannya konstan, yang berarti viskositas dinamisnya konstan setelah melewati σ₀." },
  { id: "LBI-8", subtes: "LBI", nomor: 8, bacaan: LBI_TEKS_2, svgType: "lbi_fluida", pertanyaan: "Memperbesar tegangan geser pada fluida Bingham menyebabkan …", opsi: ["Viskositas dinamis η meningkat", "Viskositas dinamis η menurun", "Laju regangan geser berubah dari 0 sampai (σ − σ₀)/η", "Laju regangan geser menurun", "Laju regangan geser tetap sebesar (σ − σ₀)/η"], kunci: 1, pembahasan: "Sebagai fluida non-Newtonian, viskositas dinamis tampak (apparent viscosity) fluida Bingham menurun seiring bertambahnya laju regangan/tegangan geser setelah melewati σ₀ (sesuai sifat umum fluida non-Newtonian yang viskositasnya bergantung pada laju regangan)." },
  { id: "LBI-9", subtes: "LBI", nomor: 9, bacaan: LBI_TEKS_3, pertanyaan: "Berdasarkan bacaan, pernyataan yang benar tentang siklus hidup cacing adalah …", opsi: ["Cacing dewasa dalam hewan inang bergerak dari usus menuju hati melalui saluran empedu", "Telur cacing menetas dalam usus besar hewan inang dan akan keluar bersama feses", "Perkembangan larva terakhir cacing Fasciola terjadi dalam tubuh siput air", "Cacing dewasa dalam hewan inang bergerak dari lambung menuju hati melalui saluran empedu", "Larva cacing dalam hewan inang berpindah dari usus menuju hati melalui pembuluh darah"], kunci: 4, pembahasan: "Secara siklus hidup, larva cacing bermigrasi dari usus menuju hati; telur baru menetas di tanah/air menjadi mirasidium, dan metaserkaria terbentuk di luar tubuh siput (pada rumput)." },
  { id: "LBI-10", subtes: "LBI", nomor: 10, bacaan: LBI_TEKS_3, pertanyaan: "Berdasarkan siklus hidup cacing Fasciola, urutan fase perkembangan yang dapat menyebabkan infeksi adalah …", opsi: ["Telur cacing → mirasidium → serkaria → metaserkaria", "Telur cacing → serkaria → mirasidium → metaserkaria", "Telur cacing → metaserkaria → serkaria → mirasidium", "Telur cacing → mirasidium → metaserkaria → serkaria", "Telur cacing → serkaria → metaserkaria → mirasidium"], kunci: 0, pembahasan: "Urutan sesuai bacaan: telur cacing → menetas menjadi mirasidium → berkembang menjadi larva serkaria (di siput air) → membentuk metaserkaria (di rumput)." },
  { id: "LBI-11", subtes: "LBI", nomor: 11, bacaan: LBI_TEKS_3, pertanyaan: "Cacing parasit pada manusia yang satu kelompok dengan cacing hati (Platyhelminthes) adalah …", opsi: ["Cacing perut", "Cacing pita", "Cacing kremi", "Cacing tambang", "Cacing filarial"], kunci: 1, pembahasan: "Cacing hati (Fasciola) dan cacing pita sama-sama termasuk filum Platyhelminthes (cacing pipih), sedangkan lainnya adalah Nemathelminthes." },
  { id: "LBI-12", subtes: "LBI", nomor: 12, bacaan: LBI_TEKS_3, pertanyaan: "Salah satu upaya untuk mencegah infeksi cacing Fasciola ke kambing atau sapi sebagai inang baru adalah …", opsi: ["Mempercepat perkembangan mirasidium menjadi larva serkaria", "Menggunakan feses hewan ternak sebagai pupuk tanaman", "Membersihkan tanaman yang tumbuh di dekat perairan", "Meningkatkan perkembangan serkaria menjadi metaserkaria", "Memberikan rumput sebagai pakan sapi dan kambing"], kunci: 2, pembahasan: "Metaserkaria menempel pada rumput/tanaman di dekat perairan tempat siput air hidup, sehingga membersihkan tanaman dekat perairan memutus rantai penularan." },
  { id: "LBI-13", subtes: "LBI", nomor: 13, bacaan: LBI_TEKS_5, pertanyaan: "Alasan utama pemerintah Indonesia menyetujui pelaksanaan referendum di Timor-Timur pada tahun 1999 adalah …", opsi: ["Untuk mendapatkan pengakuan internasional terhadap integrasi Timor-Timur", "Karena pemerintah Indonesia ingin menghentikan subsidi ke Timor-Timur", "Agar masyarakat Timor-Timur dapat memilih otonomi atau kemerdekaan", "Karena Indonesia didesak oleh dunia internasional", "Untuk memutuskan apakah Indonesia tetap mempertahankan Timor-Timur"], kunci: 2, pembahasan: "Paragraf 2 menyatakan pihak penolak integrasi menginginkan referendum untuk menentukan nasib (otonomi atau kemerdekaan), dan demi perdamaian pemerintah menyetujui jajak pendapat tersebut." },
  { id: "LBI-14", subtes: "LBI", nomor: 14, bacaan: LBI_TEKS_5, pertanyaan: "Berdasarkan bacaan di atas yang dimaksud dengan \"resolusi-resolusi PBB\" adalah …", opsi: ["Keputusan yang dibuat oleh pemerintah Indonesia untuk menjaga perdamaian", "Tuntutan internasional yang mendesak penyelesaian masalah Timor-Timur", "Seruan dari negara-negara anggota PBB agar Indonesia mengakui kedaulatan Timor-Timur", "Pernyataan dukungan negara-negara anggota PBB terhadap integrasi Timor-Timur ke Indonesia", "Seruan dari anggota Dewan Keamanan PBB untuk mengadakan referendum di Timor-Timur"], kunci: 1, pembahasan: "Paragraf 1 menyebut 'resolusi-resolusi PBB yang mendesak penyelesaian masalah Timor-Timur'." },
  { id: "LBI-15", subtes: "LBI", nomor: 15, bacaan: LBI_TEKS_5, pertanyaan: "Menurut bacaan, pernyataan yang paling tepat tentang opsi otonomi luas dan referendum adalah …", opsi: ["Otonomi luas menekankan kekuasaan pemerintah pusat, sedangkan referendum diatur oleh PBB", "Otonomi luas dan referendum pada dasarnya sama karena keduanya tetap dalam wilayah Indonesia", "Otonomi luas memberikan kedaulatan penuh, sedangkan referendum hanya memberikan pilihan integrasi", "Keduanya merupakan bagian dari upaya Indonesia dalam menunjukkan komitmen terhadap demokrasi dan hak asasi manusia", "Otonomi luas memberikan kebebasan internal tanpa memisahkan diri, sementara referendum memberikan pilihan kemerdekaan"], kunci: 4, pembahasan: "Otonomi luas ditawarkan dalam kerangka tetap bersama Indonesia, sedangkan referendum memberi pilihan antara otonomi atau kemerdekaan." },
  { id: "LBI-16", subtes: "LBI", nomor: 16, bacaan: LBI_TEKS_5, pertanyaan: "Dampak positif dari keputusan Presiden B.J. Habibie dalam menerima hasil referendum Timor-Timur adalah …", opsi: ["Meningkatkan stabilitas ekonomi di wilayah Indonesia lainnya", "Membangun citra Indonesia sebagai negara yang menghargai demokrasi", "Menurunkan konflik dengan negara tetangga yang mendukung Timor-Timur", "Mengurangi kebutuhan anggaran pertahanan di Indonesia secara drastis", "Mengurangi tekanan dunia internasional terhadap Indonesia"], kunci: 1, pembahasan: "Paragraf 4 menyatakan pemerintah Habibie memberi contoh bahwa Indonesia adalah negara demokratis dan menghargai hak setiap bangsa." },
  { id: "LBI-17", subtes: "LBI", nomor: 17, bacaan: LBI_TEKS_6, pertanyaan: "Kebijakan jangka pendek yang diambil pemerintah saat harga beras sedang mahal menurut bacaan adalah …", opsi: ["menurunkan harga beras", "menetapkan harga batas atas", "memberi subsidi kepada petani beras", "mendatangkan beras dari negara lain", "meningkatkan produktivitas petani"], kunci: 3, pembahasan: "Paragraf 3 menyatakan: 'Untuk mengatasi lonjakan harga, pemerintah biasanya melakukan impor beras' (mendatangkan beras dari negara lain)." },
  { id: "LBI-18", subtes: "LBI", nomor: 18, bacaan: LBI_TEKS_6, pertanyaan: "Istilah \"inelastis\" pada bacaan memiliki makna …", opsi: ["produktivitas petani beras konvensional sulit untuk ditingkatkan", "permintaan beras tidak terlalu berubah ketika harganya menjadi lebih mahal", "pemodal besar lebih tertarik berinvestasi di sektor beras", "petani kecil sulit mendapatkan keuntungan ketika harga beras naik", "beras konvensional memiliki nilai tambah yang lebih rendah"], kunci: 1, pembahasan: "Paragraf 1 menjelaskan: 'jumlah konsumsi beras tidak terlalu berubah walaupun harganya naik'." },
  { id: "LBI-19", subtes: "LBI", nomor: 19, bacaan: LBI_TEKS_6, pertanyaan: "Misalkan beras konvensional adalah substitusi dari beras organik. Dengan menggunakan analisis permintaan dan penawaran terhadap beras konvensional dan organik—ceteris paribus—hal yang dapat terjadi ketika harga pupuk kimia semakin murah adalah …", opsi: ["penawaran beras konvensional naik, permintaan beras organik turun", "penawaran beras konvensional naik, permintaan beras organik naik", "permintaan beras konvensional naik, permintaan beras organik turun", "permintaan beras konvensional turun, penawaran beras organik naik", "permintaan beras konvensional naik, penawaran beras organik turun"], kunci: 0, pembahasan: "Pupuk kimia adalah input padi konvensional. Jika harga input turun, penawaran beras konvensional naik sehingga harganya turun; akibatnya konsumen beralih dari beras organik ke konvensional (permintaan beras organik turun)." },
  { id: "LBI-20", subtes: "LBI", nomor: 20, bacaan: LBI_TEKS_7, pertanyaan: "Menurut bacaan, makna \"proses kondensasi\" dalam dinamika atmosfer bumi adalah …", opsi: ["perubahan akumulasi uap air menjadi energi penggerak badai", "pergerakan udara di atmosfer secara vertikal dan horizontal", "proses pelepasan energi panas pada uap air yang mendingin", "pergerakan udara lembab menuju atmosfer yang lebih dingin", "perubahan uap air yang ada di atmosfer menjadi butiran air"], kunci: 4, pembahasan: "Secara definisi ilmiah dan konteks hujan lebat, kondensasi adalah perubahan uap air di atmosfer menjadi butiran air (sambil melepaskan panas laten)." },
  { id: "LBI-21", subtes: "LBI", nomor: 21, bacaan: LBI_TEKS_7, pertanyaan: "Pernyataan berikut yang menunjukkan kekurangan dalam informasi yang disampaikan pada bacaan tentang badai adalah …", opsi: ["teks kurang memberikan gambaran tentang proses pembentukan badai dan dampaknya pada manusia serta infrastruktur", "teks kurang menjelaskan kaitan antara perubahan iklim global dan peningkatan frekuensi badai secara sederhana", "teks menyoroti pentingnya teknologi pemantauan cuaca seperti satelit, tetapi tidak membahas lebih lanjut tentang tantangan implementasinya", "teks menekankan langkah-langkah mitigasi dan adaptasi tanpa menyebutkan upaya internasional dalam menghadapi fenomena badai", "teks mengintegrasikan berbagai aspek fenomena badai, seperti sebab, dampak, dan solusi, tetapi kurang detail dalam aspek ilmiah terkait hidrometeorologi"], kunci: 2, pembahasan: "Teks menyebut satelit dan radar untuk mitigasi, namun tidak menyinggung kendala atau tantangan implementasinya di lapangan." },
  { id: "LBI-22", subtes: "LBI", nomor: 22, bacaan: LBI_TEKS_8, pertanyaan: "Masalah utama yang dihadapi tokoh utama dalam cerpen adalah …", opsi: ["keraguan tentang keputusan untuk meninggalkan kota asal", "kebingungan tokoh dalam memilih jalan untuk masa depannya", "perasaan terasingkan oleh orang-orang tersayang di sekitarnya", "kekurangan uang untuk memenuhi kebutuhan hidup sehari-hari", "ketidakmampuan mewujudkan impian besar yang pernah dibayangkan"], kunci: 1, pembahasan: "Pada paragraf terakhir, tokoh utama bimbang antara mempersiapkan diri untuk pekerjaan biasa (petugas kebersihan/kasir) atau mempertahankan keyakinannya akan kesuksesan besar." },
  { id: "LBI-23", subtes: "LBI", nomor: 23, bacaan: LBI_TEKS_8, pertanyaan: "Watak tokoh utama dapat digambarkan sebagai …", opsi: ["apatis karena tidak terlalu peduli dengan masalah hidupnya dan hanya menerima keadaan", "pesimistis karena selalu meragukan masa depannya dan mudah terpengaruh oleh pandangan orang lain", "optimistis karena terus berusaha melihat sisi baik dari segala hal meskipun banyak kesulitan yang dihadapi", "ambisius karena berusaha keras mencapai kesuksesan besar meskipun tidak memiliki dukungan materi", "egois karena lebih fokus pada perasaan dan impian pribadinya tanpa memperhatikan orang lain di sekitarnya"], kunci: 2, pembahasan: "Meskipun hidup pas-pasan dan diacuhkan penumpang bus, tokoh tetap merasa genre hidupnya inspiratif dan menghitung senyuman ramah sebagai pencapaian." },
  { id: "LBI-24", subtes: "LBI", nomor: 24, bacaan: LBI_TEKS_8, pertanyaan: "Pandangan tokoh utama terhadap perjalanan hidupnya adalah …", opsi: ["keberuntungan tidak berpengaruh banyak terhadap hidupnya", "tidak mungkin mencapai kesuksesan besar tanpa bantuan orang lain", "keberuntungan itu ada dan dapat membawa kesuksesan besar di masa depan", "kesuksesan hanya untuk orang yang mempunyai keteraturan", "kesuksesan hanya datang dari kerja keras, bukan keberuntungan"], kunci: 2, pembahasan: "Paragraf 3 menyatakan: 'Aku percaya bahwa aku bakal diberkahi keberuntungan yang akan membuatku melonjak'." },
  { id: "LBI-25", subtes: "LBI", nomor: 25, bacaan: LBI_TEKS_9, pertanyaan: "Salah satu jasa ekosistem hutan mangrove adalah …", opsi: ["meningkatkan abrasi dan potensi ekonomi petambak", "memfasilitasi penyerapan dan penyimpanan karbon", "menghindari akibat pasang surut air laut di pesisir", "mempercepat pencapaian konsep wanamina", "menghalangi pertumbuhan larva biota laut"], kunci: 1, pembahasan: "Ekosistem mangrove memiliki jasa ekologis penting berupa pencegahan abrasi, ruang sedimentasi, serta penyerapan dan penyimpanan karbon." },
  { id: "LBI-26", subtes: "LBI", nomor: 26, bacaan: LBI_TEKS_9, pertanyaan: "Menurut bacaan, yang dimaksud dengan blue economy adalah …", opsi: ["memanfaatkan monokultur mangrove untuk budidaya ikan laut", "mengeksploitasi ikan di laut dangkal dan pesisir secara maksimal", "memanfaatkan hasil laut secara lestari dan berkelanjutan", "mengubah pertumbuhan mangrove dari yang tidak teratur menjadi lebih teratur", "mengembangkan wisata dan energi laut untuk menghasilkan beragam hasil panen"], kunci: 2, pembahasan: "Prinsip ekonomi biru (blue economy) berfokus pada pemanfaatan sumber daya perairan/laut secara lestari dan berkelanjutan." },
  { id: "LBI-27", subtes: "LBI", nomor: 27, bacaan: LBI_TEKS_9, pertanyaan: "Keuntungan utama IMTA dibandingkan LEISA adalah …", opsi: ["menghasilkan satu komoditas produk perikanan", "meningkatkan jumlah predator di tambak", "menumpuk serasah daun di pesisir", "meningkatkan kandungan oksigen di ekosistem perairan", "mencegah masuknya biota liar ke ekosistem tambak"], kunci: 3, pembahasan: "LEISA menyebabkan asupan O₂ rendah karena tajuk mangrove menghalangi cahaya, sedangkan IMTA mengatur tata letak mangrove agar cahaya masuk sehingga kandungan oksigen terjaga/meningkat." },
  { id: "LBI-28", subtes: "LBI", nomor: 28, bacaan: LBI_TEKS_9, pertanyaan: "Berdasarkan isi bacaan, akibat yang akan muncul jika program wanamina tidak dilakukan oleh petambak adalah …", opsi: ["mutu hasil panen petambak tradisional akan semakin menurun", "kesuburan hutan mangrove di daerah pesisir semakin meningkat", "serasah yang dihasilkan hutan mangrove semakin sedikit", "biodiversitas hasil panen petambak semakin meningkat", "kandungan O₂ di perairan pesisir semakin menurun"], kunci: 0, pembahasan: "Wanamina memadukan jasa ekosistem mangrove untuk menjaga kesuburan dan meningkatkan produktivitas tambak; tanpanya mutu hasil panen berisiko menurun." },
  { id: "LBI-29", subtes: "LBI", nomor: 29, bacaan: LBI_TEKS_10, pertanyaan: "Menurut lembaga internasional (Fitch Ratings), risiko langsung yang dihadapi pemerintah negara pada bacaan terhadap kebijakan pemeriksaan kesehatan gratis adalah …", opsi: ["naiknya harga-harga barang", "naiknya pinjaman pemerintah", "naiknya rasio belanja pemerintah terhadap PDB", "turunnya kepercayaan pemerintah luar negeri", "turunnya bunga kredit perbankan"], kunci: 1, pembahasan: "Paragraf 2 menyatakan: 'Fitch Ratings memperingatkan bahwa pembiayaan program ini dapat meningkatkan utang (pinjaman) pemerintah dan berisiko menurunkan peringkat kredit'." },
  { id: "LBI-30", subtes: "LBI", nomor: 30, bacaan: LBI_TEKS_10, pertanyaan: "Istilah \"pelebaran defisit anggaran\" pada bacaan memiliki makna …", opsi: ["meningkatnya beban bunga pinjaman yang harus dibayarkan pemerintah", "bertambahnya rasio belanja APBN terhadap PDB", "memburuknya kondisi ekonomi nasional", "berkurangnya stabilitas perekonomian nasional", "bertambahnya selisih pendapatan dan belanja pemerintah"], kunci: 4, pembahasan: "Defisit anggaran adalah selisih lebih antara belanja terhadap pendapatan negara; pelebaran defisit berarti bertambahnya selisih tersebut." }
];

const LBE_TEKS_1 = {
  headers: ["User / Date", "Post"],
  rows: [
    ["SPookin\n06-11-2024", "Seven years ago, I began taking psychiatric medication, and since then, I've gained a significant amount of weight. I used to be active, fit, and proud of my body, but now I can barely stand to look at myself. Walking is difficult, my clothes barely fit, I sweat easily, and stretch marks have appeared. Friends and family look at me with what feels like disappointment, and I struggle to feel attractive. Has anyone else experienced changes in how people treat them since gaining weight?"],
    ["NancyW\n08-11-2024", "From what I've seen, weight can deeply influence how people perceive and treat us. How do the meds affect you?"],
    ["Rawlinsc\n10-11-2024", "I'm on so many medications that it's impossible to know which one causes which side effect."],
    ["Meaow12\n15-11-2024", "I actually think larger women are often treated better than slimmer ones these days. For me, the biggest issue of my weight gaining is my health. I used to climb stairs and run effortlessly. Now, after just a few seconds, I'm out of breath, my heart races, and I feel lightheaded. It's tough, especially when I'm trying to catch a bus."],
    ["Mayflower7\n16-11-2024", "I was once a healthy size, and I feel devastated by what's happened. It's frustrating how my medications made me gain weight. I feel judged, especially while shopping."],
    ["Sober4Life\n16-11-2024", "I stopped taking the meds and lost over 100 pounds, but I still feel judged. People just see me as a thinner version of myself."]
  ]
};

const LBE_TEKS_2 = `Text 1
There are an estimated 240 million children with disabilities worldwide. Like all children, children with disabilities have ambitions and dreams for their future. They also need quality education to develop their skills and realize their full potential.
However, children with disabilities are often ignored in policymaking. This limits their access to education and their ability to participate in social, economic, and political life. Worldwide, these children are among the most likely to be out of school. They often struggle to get an education. This is because of discrimination, shame, and schools' failure to meet the needs of students with disabilities.
Inclusive education is the most effective way to give all children a fair chance to go to school, to learn, and to build the skills they need to succeed. Inclusive education means all children in the same classrooms, in the same schools. It means real learning opportunities for groups who have traditionally been excluded. These include children with disabilities as well as speakers of minority languages. Inclusive systems value what every student uniquely brings to the classroom and help different groups learn and grow together.
(Adapted from https://www.unicef.org/)

Text 2
Inclusive education supports all students in a community or class regardless of their strengths or weaknesses and helps them reach their full potential. It includes strategies, methods, and activities that promote equal education for everyone. However, there are several challenges when it comes to including students with disabilities.
The first problem is that teachers are not trained enough. Teachers are vital in inclusive learning, but many do not know how to teach or support children with disabilities. This lack of training and skills slows down inclusion.
The second issue is societal norms and attitudes. Many people still hold outdated views and resist including students with disabilities. In some cultures, this makes things even worse, leading to discrimination and blocking access to education.
Next is the lack of inclusive teaching methods. These methods need financial support, but funding is often not available. Without enough money, it is hard to provide training for teachers and school specialists. However, this is crucial for inclusive education.
Another challenge is the lack of accessible technology. Inclusive education needs an environment that works for everyone. Without this technology, it is difficult to make education fair, respectful, and free from discrimination.
The last challenge is curriculum. A strict curriculum that does not offer different teaching methods for students with disabilities prevents successful inclusion. Also, if study plans do not consider different ways of learning, students with disabilities will not benefit.
(Adapted from https://www.safesearchkids.com/)`;

const LBE_TEKS_3 = `Text 1 (Teks 3)
Scientists are trying to fabricate diamonds at lower temperatures. Diamonds' ability to deal with high electrical voltages and effectively disperse heat makes them valuable in the semiconductor sector. However, enormous heat is often needed to create diamonds.
The researchers are trying to find ways to grow diamonds at lower temperatures without losing quality. They discovered that acetylene, a gas, can help grow diamonds but can also create soot, which is not useful. The key is to control the temperature. Above a certain temperature, acetylene helps grow diamonds. Below that temperature, it creates soot. Soot is a mass of impure carbon particles resulting from the incomplete combustion of hydrocarbons. Soot is considered a hazardous substance with carcinogenic properties.
Hydrogen also plays a role in diamond growth. Hydrogen dissociation is crucial for transforming methane into acetylene and transporting atomic hydrogen to the diamond growth surface. More hydrogen near the surface means more diamond can form, even at lower temperatures.
The researchers are also studying a special type of diamond called quantum diamond, which has nitrogen-vacancy (NV) centers. These NV centers are useful for quantum computing and sensing. The challenge is to add a single layer of hydrogen atoms to the diamond surface without damaging the NV centers.
(Adapted from https://www.sciencedaily.com/)

Text 2 (Teks 4)
Carbon is a common element found in many things around us. It can form different materials, like diamond and soot, depending on how its atoms are arranged. Diamond is a form of carbon where the atoms are arranged in a crystal lattice. This structure makes diamond very hard and able to withstand high temperatures and pressures. Diamonds are used in jewellery because they sparkle, but they are also important in industry. They can cut through hard materials and are used in electronics because they conduct heat well.
Soot is another form of carbon, but it is very different from diamond. Soot is made of tiny black particles that are produced when something burns incompletely, like wood or coal. It is often seen as black smoke from chimneys or car exhausts. Soot can be harmful to health if inhaled and can also cause pollution.
The difference between diamond and soot comes from how the carbon atoms are arranged. In diamonds, the atoms are tightly packed in a strong, regular pattern. In soot, the atoms are loosely arranged in a random pattern, making it soft and powdery.
Scientists are interested in how to control the formation of diamond and soot. By understanding the conditions that lead to each form, they can create diamonds in laboratories for various uses. For example, diamonds can be grown at lower temperatures to be used in electronics without damaging other components.
(Adapted from https://www.sciencedaily.com/)`;

const SOAL_LBE = [
  { id: "LBE-1", subtes: "LBE", nomor: 1, bacaanTable: LBE_TEKS_1, pertanyaan: "Who also shared personal struggles about body changes because of medication?", opsi: ["NancyW", "Rawlinsc", "Meaow12", "Mayflower7", "Sober4Life"], kunci: 3, pembahasan: "Mayflower7 explicitly states: 'It's frustrating how my medications made me gain weight. I feel judged, especially while shopping.'" },
  { id: "LBE-2", subtes: "LBE", nomor: 2, bacaanTable: LBE_TEKS_1, pertanyaan: "The word 'can' in NancyW's response is used to express …", opsi: ["a doubt", "a certainty", "a possibility", "a permission", "an obligation"], kunci: 2, pembahasan: "In 'weight can deeply influence how people perceive and treat us', the modal 'can' expresses a general possibility." },
  { id: "LBE-3", subtes: "LBE", nomor: 3, bacaanTable: LBE_TEKS_1, pertanyaan: "Which of the following issues is stated at the beginning of the thread?", opsi: ["Difficulty in being attractive", "Effects of taking obesity medication", "Loss of self-confidence due to weight gain", "How to treat people with weight problems", "Health issues resulted from weight gaining"], kunci: 2, pembahasan: "SPookin opens the thread describing weight gain from psychiatric meds and says 'now I can barely stand to look at myself' and 'struggle to feel attractive', indicating loss of self-confidence." },
  { id: "LBE-4", subtes: "LBE", nomor: 4, bacaanTable: LBE_TEKS_1, pertanyaan: "Who gave evidence on experiencing a health issue because of weight gain?", opsi: ["NancyW", "Rawlinsc", "Meaow12", "Mayflower7", "Sober4Life"], kunci: 2, pembahasan: "Meaow12 mentions: 'the biggest issue of my weight gaining is my health... I'm out of breath, my heart races, and I feel lightheaded.'" },
  { id: "LBE-5", subtes: "LBE", nomor: 5, bacaanTable: LBE_TEKS_1, pertanyaan: "The purpose of Sober4Life's response in the thread is to …", opsi: ["recommend others be thinner", "stop medication for a healthier life", "offer medical advice on weight loss", "praise others for their weight-loss journey", "express frustration over being judged even after losing weight"], kunci: 4, pembahasan: "Sober4Life states: 'I stopped taking the meds and lost over 100 pounds, but I still feel judged.'" },
  { id: "LBE-6", subtes: "LBE", nomor: 6, bacaanTable: LBE_TEKS_1, pertanyaan: "Who posted the most irrelevant response to Spookin?", opsi: ["NancyW", "Rawlinsc", "Meaow12", "Mayflower7", "Sober4Life"], kunci: 1, pembahasan: "SPookin asked about changes in how people treat them since gaining weight. Rawlinsc only mentioned not knowing which medication causes which side effect without addressing treatment or weight." },
  { id: "LBE-7", subtes: "LBE", nomor: 7, bacaanTable: LBE_TEKS_1, pertanyaan: "What is the tone of the thread?", opsi: ["Reflective", "Dismissive", "Persuasive", "Encouraging", "Lighthearted"], kunci: 0, pembahasan: "Participants reflect thoughtfully on their personal experiences with medication, weight changes, and social judgment." },
  { id: "LBE-8", subtes: "LBE", nomor: 8, bacaan: LBE_TEKS_2, pertanyaan: "According to Text 1, what is the effect of overlooking children with disabilities in developing policies?", opsi: ["Their access to many aspects of life is not highly prioritized by their family members.", "Schools do not provide financial or social support for students with disabilities.", "They struggle to get access to education and participate fully in their societies.", "They start to fight for their rights in social, economic, and political sectors.", "Their communities tend to see them as a burden in their daily lives."], kunci: 2, pembahasan: "Text 1 Paragraph 2 states that being ignored in policymaking 'limits their access to education and their ability to participate in social, economic, and political life.'" },
  { id: "LBE-9", subtes: "LBE", nomor: 9, bacaan: LBE_TEKS_2, pertanyaan: "The phrase 'out of school' in Text 1 Paragraph 2 is closest in meaning to …", opsi: ["working instead of studying", "being on a school holiday", "graduating from school", "not studying indoors", "not attending school"], kunci: 4, pembahasan: "'Out of school' in this context means not enrolled in or not attending school." },
  { id: "LBE-10", subtes: "LBE", nomor: 10, bacaan: LBE_TEKS_2, pertanyaan: "Which of the following is the best main idea of Text 1?", opsi: ["Speakers of minority languages must be in the same group with children with disabilities to learn necessary life skills.", "The number of children with disabilities in many parts of the world is alarming.", "Inclusive education is important to ensure that children with disabilities can access education and participate in social, economic, and political life.", "Children with disabilities are often discriminated and unable to get proper education.", "Having all children in the same classrooms means that the school is inclusive, thus supporting the development of this school."], kunci: 2, pembahasan: "Text 1 highlights barriers faced by children with disabilities and presents inclusive education as the most effective way to give them fair access." },
  { id: "LBE-11", subtes: "LBE", nomor: 11, bacaan: LBE_TEKS_2, pertanyaan: "Which of the following best restates the statement \"Many people still hold outdated views and resist including students with disabilities.\" in Text 2 Paragraph 3?", opsi: ["Most people, especially those who are old, tend to refuse welcoming students with special needs.", "Many people still cling to old beliefs and are against including students with disabilities.", "Whether people are old or young, they can still believe in obsolete ideas that students with disabilities.", "Many students with special needs have outdated ideas that they are social outcasts.", "Old-fashioned mindsets and rejection towards students with disabilities are prevalent among older generation."], kunci: 1, pembahasan: "'Hold outdated views' = cling to old beliefs; 'resist including' = are against including." },
  { id: "LBE-12", subtes: "LBE", nomor: 12, bacaan: LBE_TEKS_2, pertanyaan: "The purpose of Text 2 is to …", opsi: ["inform possible ways to address the challenges of including students with disabilities", "highlight why inclusive teaching needs plenty of funding", "describe the burden of teachers in inclusive schools", "explain the obstacles of inclusive education", "stand against inclusive education"], kunci: 3, pembahasan: "Text 2 systematically lists five challenges/obstacles to inclusive education (teacher training, societal norms, funding/methods, technology, curriculum)." },
  { id: "LBE-13", subtes: "LBE", nomor: 13, bacaan: LBE_TEKS_2, pertanyaan: "Which of the following statements from Text 2 shows the author's negative attitude toward some cultural norms?", opsi: ["However, there are several challenges when it comes to including students with disabilities. (Paragraph 1)", "The second issue is societal norms and attitudes. (Paragraph 3)", "Many people still hold outdated views and resist including students with disabilities. (Paragraph 3)", "In some cultures, this makes things even worse, leading to discrimination and blocking access to education. (Paragraph 3)", "However, this is crucial for inclusive education. (Paragraph 4)"], kunci: 3, pembahasan: "The phrase 'makes things even worse, leading to discrimination and blocking access' clearly conveys a negative evaluation." },
  { id: "LBE-14", subtes: "LBE", nomor: 14, bacaan: LBE_TEKS_2, pertanyaan: "Which of the following is the best synthesis of the two texts?", opsi: ["Children with disabilities should be given opportunities to study through inclusive education, despite some challenges.", "Changing the old paradigm that children with disabilities do not need to be prioritized in education is challenging.", "The challenges of inclusive education can be addressed by having more resources for schools.", "Societies have to be educated to welcome children with disabilities to their lives.", "People should consider the pros and cons of inclusive education."], kunci: 0, pembahasan: "Text 1 emphasizes the importance of inclusive education for children with disabilities, while Text 2 outlines the challenges that must be overcome." },
  { id: "LBE-15", subtes: "LBE", nomor: 15, bacaan: LBE_TEKS_3, pertanyaan: "According to Text 1, hydrogen dissociation is important in the diamond growth process because it …", opsi: ["can be accelerated using methane to form NV centers without damaging the diamond's surface", "can react with acetylene to produce soot that can grow diamonds at low temperatures", "produces soot that accelerates diamond growth at relatively low temperatures", "can react with methane to prevent the formation of soot, which is toxic to diamond growth", "converts methane into acetylene and delivers atomic hydrogen to the diamond growth surface"], kunci: 4, pembahasan: "Text 1 Paragraph 3 states: 'Hydrogen dissociation is crucial for transforming methane into acetylene and transporting atomic hydrogen to the diamond growth surface.'" },
  { id: "LBE-16", subtes: "LBE", nomor: 16, bacaan: LBE_TEKS_3, pertanyaan: "The word 'They' in Text 2 Paragraph 1 refers to …", opsi: ["hard materials", "atoms", "temperatures and pressures", "diamonds", "electronics"], kunci: 3, pembahasan: "In 'Diamonds are used in jewellery... They can cut through hard materials...', 'They' refers to 'diamonds'." },
  { id: "LBE-17", subtes: "LBE", nomor: 17, bacaan: LBE_TEKS_3, pertanyaan: "Information about types of carbon products that are harmful to health can be found in …", opsi: ["Text 1 Paragraph 1 and Text 2 Paragraph 1", "Text 1 Paragraph 2 and Text 2 Paragraph 2", "Text 1 Paragraph 3 and Text 2 Paragraph 1", "Text 1 Paragraph 3 and Text 2 Paragraph 3", "Text 1 Paragraph 4 and Text 2 Paragraph 4"], kunci: 1, pembahasan: "Text 1 Paragraph 2 calls soot 'a hazardous substance with carcinogenic properties', and Text 2 Paragraph 2 states 'Soot can be harmful to health if inhaled'." },
  { id: "LBE-18", subtes: "LBE", nomor: 18, bacaan: LBE_TEKS_3, pertanyaan: "What is the relationship between Text 1 and Text 2?", opsi: ["Text 1 explains two types of carbon structure, and the growth process of soot is discussed in Text 2.", "Text 2 highlights the forms of carbon structure, while Text 1 illustrates the growth process of one of the forms.", "Text 2 outlines the utilization of one type of carbon structure in the electronics industry described in Text 1.", "Both texts explain the use of methane gas and acetylene gas in the low-temperature diamond growth process.", "Text 1 criticizes the diamond structure explained in Text 2."], kunci: 1, pembahasan: "Text 2 explains two forms of carbon (diamond and soot) and their atomic structures, whereas Text 1 focuses on the low-temperature growth process of diamond." },
  { id: "LBE-19", subtes: "LBE", nomor: 19, bacaan: LBE_TEKS_3, pertanyaan: "Based on the two texts, which of the following will most likely happen in the future?", opsi: ["The use of diamond in the electronics industry will become more widespread in line with the development of low-temperature diamond growth methods.", "The nitrogen-vacancy centers will be used in quantum computing industries to create an efficient mechanism of low temperature diamond growth.", "The use of soot as a raw material for electronic components will increase due to the successful growth of diamond at low temperatures.", "Methane and acetylene gases will increasingly be used along with hydrogen to produce sparkle and expensive jewellery like diamonds.", "Soot, another form of carbon, will be widely produced by burning wood or coal and will be used in car exhausts."], kunci: 0, pembahasan: "Text 2 Paragraph 4 explicitly notes: 'diamonds can be grown at lower temperatures to be used in electronics without damaging other components.'" },
  { id: "LBE-20", subtes: "LBE", nomor: 20, bacaan: LBE_TEKS_3, pertanyaan: "Based on Text 1 and Text 2, which of the following recommendations is appropriate to be implemented?", opsi: ["Diamonds should be widely used in jewellery industry due to their mechanical properties as hard materials and excellent heat conductors.", "The low-temperature soot fabrication process should be continuously developed for its application in the production of electronic components.", "The low-temperature diamond fabrication process should be continuously developed for wide applications of diamond materials in electronic goods.", "Hydrogen dissociation should be used in transporting methane into acetylene gas as a catalyst in the process of the diamond growth at low temperatures.", "The use of hydrogen, methane, and acetylene gases in the low-temperature diamond growth process should be reduced due to their dangers to human health."], kunci: 2, pembahasan: "Both texts emphasize the value of diamonds in electronics and the importance of developing low-temperature fabrication methods." }
];

const PM_TEKS_1 = `Teks 1

Di RT A terdapat 8 keluarga tinggal di utara jalan dan 12 keluarga tinggal di selatan jalan. RT A akan mengadakan acara keakraban. Untuk persiapan acara tersebut diadakan pertemuan dengan setiap keluarga yang mewakili satu orang. Pada pertemuan tersebut akan dipilih panitia inti acara keakraban yang terdiri atas ketua, wakil ketua, bendahara, dan sekretaris dari 20 wakil keluarga yang hadir. Pemilihan dilakukan secara acak.`;

const PM_TEKS_2 = `Teks 2

Terdapat 64 kotak yang diberi nomor mulai dari 1 sampai 64. Kotak-kotak tersebut diisi kelereng warna merah dan putih dengan aturan kotak mulai dari nomor 1 sampai nomor 64 diisi kelereng merah sejumlah ganjil mulai dari 1 kelereng secara berurutan. Sebaliknya, kotak nomor 64 sampai nomor 1 diisi kelereng putih dengan beda 3 dimulai dari 1 kelereng secara berurutan.`;

const PM_TEKS_3 = `Teks 3

Sebuah tiang lampu dengan lampu terpasang di puncaknya berada di sudut lapangan olahraga. Ani dengan tinggi badan 1,5 m berdiri sejauh 15 m di depan tiang tersebut. Di sisi lain, di depan tiang lampu tersebut, dipasang dua tiang, yaitu di titik A dan D untuk menyangga sebuah papan pengumuman berbentuk persegi panjang, yaitu CDEF. Jarak tiang pengumuman ke tiang lampu adalah AL = BL = 5 m. Tinggi papan pengumuman CF = 3 m dan lebarnya CD = 5 m, sedangkan tinggi tiang AE = 8 m.`;

const PM_TEKS_4 = `Teks 4

Suatu agen minyak goreng selalu menerima pasokan minyak dari pabrik dan kemudian menjual kepada para pedagang pengecer. Data pasokan minyak goreng, dalam satuan kl (dengan 1 kl = 1.000 liter), dan yang terjual tiap hari dalam satu minggu disajikan dalam diagram berikut.`;

const PM_TEKS_5 = `Teks 5

Sebuah papan reklame terbuat dari x papan-papan berbentuk persegi, masing-masing berukuran 58 cm × 58 cm.`;

const PM_TEKS_6 = `Teks 6

Agar tampak lebih estetis, Pak Tono bermaksud menambahkan sekat pada ruang tamu yang menyatu dengan ruang keluarga. Sekat berbentuk persegi panjang yang lebarnya adalah setengah dari lebar ruangan dan tingginya sampai plafon. Sekat terbuat dari x kaca-kaca persegi yang disatukan dengan bingkai kayu.`;

const SOAL_PM = [
  { id: "PM-1", subtes: "PM", nomor: 1, bacaan: PM_TEKS_1, pertanyaan: "Banyak cara terpilihnya panitia inti dengan ketua tinggal di utara jalan dan wakil ketua tinggal di selatan jalan adalah …", opsi: ["13.824", "17.280", "27.648", "29.376", "31.104"], kunci: 3, pembahasan: "Ketua (utara) = 8 cara, Wakil ketua (selatan) = 12 cara, Bendahara (sisa 18 orang) = 18 cara, Sekretaris (sisa 17 orang) = 17 cara. Total = 8 × 12 × 18 × 17 = 29.376." },
  { id: "PM-2", subtes: "PM", nomor: 2, bacaan: PM_TEKS_1, pertanyaan: "Pada pertemuan tersebut akan dipilih empat orang untuk menyanyi. Peluang terpilihnya keempatnya adalah orang yang tinggal di utara jalan adalah …", opsi: ["14/969", "29/969", "56/969", "1/6", "1/3"], kunci: 0, pembahasan: "P = C(8,4) / C(20,4) = 70 / 4.845 = 14 / 969." },
  { id: "PM-3", subtes: "PM", nomor: 3, bacaan: PM_TEKS_1, pertanyaan: "Pada pertemuan tersebut juga dipilih tiga orang untuk mewakili RT dalam suatu kegiatan di kelurahan. Peluang terpilihnya satu orang dari utara jalan dan dua orang dari selatan jalan atau ketiganya dari selatan jalan adalah …", opsi: ["55/285", "139/285", "19/76", "187/285", "55/76"], kunci: 3, pembahasan: "Banyak cara = C(8,1)·C(12,2) + C(12,3) = 8(66) + 220 = 528 + 220 = 748. Total C(20,3) = 1.140. Peluang = 748 / 1.140 = 187 / 285." },
  { id: "PM-4", subtes: "PM", nomor: 4, bacaan: PM_TEKS_1, pertanyaan: "Peluang terpilihnya ketua dan wakil ketua tempat tinggalnya terpisah oleh jalan serta bendahara dan sekretaris tinggalnya di selatan jalan adalah …", opsi: ["88/969", "132/969", "176/969", "220/969", "264/969"], kunci: 2, pembahasan: "Bendahara & sekretaris (dari 12 selatan): 12 × 11 = 132 cara. Sisa: 8 utara, 10 selatan. Ketua & wakil terpisah jalan: (8 × 10) + (10 × 8) = 160 cara. Total sukses = 132 × 160 = 21.120. Ruang sampel = 20 × 19 × 18 × 17 = 116.280. Peluang = 21.120 / 116.280 = 176 / 969." },
  { id: "PM-5", subtes: "PM", nomor: 5, bacaan: PM_TEKS_2, pertanyaan: "Jika Uₙ menyatakan banyak kelereng putih pada kotak nomor n, maka Uₙ = …", opsi: ["193 − 3n, n = 1, 2, …, 64", "193 + 3n, n = 1, 2, …, 64", "193 − n, n = 1, 2, …, 64", "192 − n, n = 1, 2, …, 64", "192 + n, n = 1, 2, …, 64"], kunci: 0, pembahasan: "Kotak 64 berisi 1 putih, kotak 63 berisi 4 putih, dst. Uₙ = 1 + (64 − n) × 3 = 193 − 3n." },
  {
    id: "PM-6",
    subtes: "PM",
    nomor: 6,
    type: "table_boolean",
    bacaan: PM_TEKS_2,
    pertanyaan: "Tentukan nilai kebenaran (Ya / Tidak) untuk setiap pernyataan berikut berdasarkan aturan pengisian kelereng pada Teks 2:",
    pernyataanTabel: [
      "Banyak kelereng pada kotak nomor 64 adalah 128",
      "Banyak kelereng putih pada kotak nomor 4 adalah 181",
      "Selisih kelereng merah dan putih pada kotak nomor 11 adalah 141"
    ],
    kunciTabel: ["Ya", "Ya", "Tidak"],
    pembahasan: "1) Kotak 64: Merah = 2(64)−1 = 127, Putih = 1, Total = 128 (Ya). 2) Putih kotak 4: U₄ = 193 − 3(4) = 181 (Ya). 3) Kotak 11: Merah = 21, Putih = 193 − 33 = 160, Selisih = 160 − 21 = 139 ≠ 141 (Tidak)."
  },
  { id: "PM-7", subtes: "PM", nomor: 7, bacaan: PM_TEKS_2, pertanyaan: "Jumlah kelereng dari kotak nomor 1 sampai kotak nomor 4 adalah …", opsi: ["731", "750", "758", "819", "823"], kunci: 2, pembahasan: "Total per kotak = (2n − 1) + (193 − 3n) = 192 − n. Untuk n = 1, 2, 3, 4: 191 + 190 + 189 + 188 = 758." },
  { id: "PM-8", subtes: "PM", nomor: 8, bacaan: PM_TEKS_2, pertanyaan: "Jika setiap kotak mulai dari kotak nomor 1 diisi kelereng hijau sejumlah genap dimulai dari 2 kelereng secara berurutan, jumlah seluruh kelereng pada kotak nomor 5 sampai nomor 7 adalah …", opsi: ["590", "591", "592", "593", "594"], kunci: 4, pembahasan: "Kelereng hijau Hₙ = 2n. Total per kotak = (192 − n) + 2n = 192 + n. Untuk n = 5, 6, 7: 197 + 198 + 199 = 594." },
  { id: "PM-9", subtes: "PM", nomor: 9, bacaan: PM_TEKS_3, svgType: "pm_lampu_bayangan", pertanyaan: "Jika panjang bayangan Ani 5 m, tinggi tiang lampu adalah … m.", opsi: ["5,8", "5,9", "6,0", "6,2", "6,5"], kunci: 2, pembahasan: "Kesebangunan segitiga: t / 1,5 = (15 + 5) / 5 = 4 → t = 4 × 1,5 = 6,0 m." },
  { id: "PM-10", subtes: "PM", nomor: 10, bacaan: PM_TEKS_3, svgType: "pm_lampu_bayangan", pertanyaan: "Misalkan tinggi tiang lampu adalah 10 m. Jika Dodi yang tinggi badannya 1,8 m dan berdiri di depan tiang lampu mempunyai panjang bayangan 9 m, jarak Dodi dan tiang lampu adalah … m.", opsi: ["42", "41", "40", "39", "38"], kunci: 1, pembahasan: "10 / 1,8 = (x + 9) / 9 → x + 9 = 50 → x = 41 m." },
  { id: "PM-11", subtes: "PM", nomor: 11, bacaan: PM_TEKS_3, svgType: "pm_lampu_bayangan", pertanyaan: "Misalkan tinggi tiang lampu adalah 10 m. Panjang bayangan sisi atas papan pengumuman, yaitu E'F' = … m.", opsi: ["16", "18", "20", "24", "25"], kunci: 4, pembahasan: "Tinggi sisi atas EF = 8 m, tinggi lampu = 10 m. Faktor proyeksi = 10 / (10 − 8) = 5. Maka E'F' = 5 × EF = 5 × 5 = 25 m." },
  { id: "PM-12", subtes: "PM", nomor: 12, bacaan: PM_TEKS_3, svgType: "pm_lampu_bayangan", pertanyaan: "Misalkan tinggi tiang lampu adalah 10 m. Panjang bayangan sisi samping papan pengumuman, yaitu C'F' = … m.", opsi: ["14,0", "14,2", "14,5", "14,7", "15,0"], kunci: 4, pembahasan: "Tinggi C = 8 − 3 = 5 m, jarak ke lampu = 5 m → jarak bayangan C' dari L = 5 × 10/(10 − 5) = 10 m. Jarak F' dari L = 5 × 10/(10 − 8) = 25 m. Maka C'F' = 25 − 10 = 15,0 m." },
  { id: "PM-13", subtes: "PM", nomor: 13, bacaan: PM_TEKS_4, svgType: "pm_stok_minyak", pertanyaan: "Berdasarkan diagram di atas, stok minyak terbanyak pada minggu itu adalah … kl.", opsi: ["2", "4", "6", "8", "10"], kunci: 2, pembahasan: "Stok kumulatif harian (Pasokan − Terjual): Senin=2, Selasa=2+14−12=4, Rabu=4+10−8=6, Kamis=6+8−14=0, Jumat=0+10−8=2, Sabtu=2+12−14=0, Minggu=0+10−10=0. Stok terbanyak = 6 kl." },
  {
    id: "PM-14",
    subtes: "PM",
    nomor: 14,
    type: "table_boolean",
    bacaan: PM_TEKS_4,
    svgType: "pm_stok_minyak",
    pertanyaan: "Tentukan nilai kebenaran (Ya / Tidak) untuk setiap pernyataan berikut berdasarkan diagram stok minyak harian:",
    pernyataanTabel: [
      "Kekosongan minyak di agen terjadi pada hari Minggu saja",
      "Stok minyak dalam satu minggu sebanyak 5 ton terjadi pada hari Rabu dan Sabtu",
      "Rata-rata penjualan per hari dalam waktu satu minggu adalah 9 kl"
    ],
    kunciTabel: ["Tidak", "Tidak", "Tidak"],
    pembahasan: "1) Stok nol terjadi pada Kamis, Sabtu, dan Minggu (Tidak). 2) Stok Rabu 6 kl dan Sabtu 0 kl (Tidak). 3) Total terjual = 4+12+8+14+8+14+10 = 70 kl, rata-rata = 70/7 = 10 kl (Tidak)."
  },
  { id: "PM-15", subtes: "PM", nomor: 15, bacaan: PM_TEKS_4, svgType: "pm_stok_minyak", pertanyaan: "Setelah dilakukan perhitungan, dalam satu minggu itu ternyata agen membutuhkan biaya untuk operasional dan modal sebesar 90% dari total penjualan dalam satu minggu itu. Jika satu liter minyak dijual dengan harga Rp12.000,00, keuntungan pedagang pada minggu itu adalah … juta rupiah.", opsi: ["63", "84", "105", "126", "147"], kunci: 1, pembahasan: "Total penjualan = 70 kl = 70.000 liter. Omzet = 70.000 × Rp12.000 = Rp840 juta. Keuntungan = 10% × Rp840 juta = Rp84 juta." },
  { id: "PM-16", subtes: "PM", nomor: 16, bacaan: PM_TEKS_4, svgType: "pm_stok_minyak", pertanyaan: "Berdasarkan pengalaman pedagang, harga akan menurun jika stok pada hari tersebut lebih dari rata-rata stok ditambah ¼ simpangan baku. Agen akan mengalami penurunan keuntungan pada hari …", opsi: ["Senin dan Selasa", "Selasa dan Rabu", "Rabu dan Kamis", "Kamis dan Jumat", "Jumat dan Minggu"], kunci: 1, pembahasan: "Stok harian: 2, 4, 6, 0, 2, 0, 0. Rata-rata = 2 kl; simpangan baku ≈ 2,14 kl. Batas = 2 + 0,25(2,14) ≈ 2,535 kl. Hari dengan stok > 2,535 kl adalah Selasa (4 kl) dan Rabu (6 kl)." },
  { id: "PM-17", subtes: "PM", nomor: 17, bacaan: PM_TEKS_5, pertanyaan: "Jika f adalah fungsi yang menyatakan luas papan reklame (dalam m²), f(x) = …", opsi: ["3364x", "116x", "33,64x", "1,16x", "0,3364x"], kunci: 4, pembahasan: "58 cm = 0,58 m. Luas satu papan = 0,58 × 0,58 = 0,3364 m². Untuk x papan, f(x) = 0,3364x." },
  { id: "PM-18", subtes: "PM", nomor: 18, bacaan: PM_TEKS_5, pertanyaan: "Jika x = 15 dan panjang sisi samping papan reklame 1,74 m, panjang sisi bawah papan reklame adalah … m.", opsi: ["2,0", "2,9", "3,1", "3,2", "3,3"], kunci: 1, pembahasan: "Banyak baris = 1,74 / 0,58 = 3 baris. Banyak kolom = 15 / 3 = 5 kolom. Panjang sisi bawah = 5 × 0,58 = 2,9 m." },
  { id: "PM-19", subtes: "PM", nomor: 19, bacaan: PM_TEKS_5, pertanyaan: "Agar lebih menarik perhatian publik, papan-papan penyusun papan reklame diberi bingkai. Jika papan-papan itu disusun 3 baris dan 5 kolom serta tiap papan diberi bingkai yang lebarnya 2 cm (total sisi per papan bertambah 2 cm), ukuran papan reklame adalah … m².", opsi: ["1,77 × 2,95", "1,80 × 3,00", "1,03 × 3,06", "1,06 × 3,10", "1,09 × 3,15"], kunci: 1, pembahasan: "Ukuran per papan menjadi 60 cm = 0,60 m. Tinggi = 3 × 0,60 = 1,80 m dan panjang = 5 × 0,60 = 3,00 m." },
  { id: "PM-20", subtes: "PM", nomor: 20, bacaan: PM_TEKS_5, pertanyaan: "Setiap papan reklame diberi bingkai selebar 2 cm (ukuran sisi menjadi 58 + 4 = 62 cm). Diketahui biaya pemasangan papan berbingkai sebesar Rp150.000 per buah. Jika biaya pemasangan seluruh papan berbingkai adalah Rp2.250.000, luas papan reklame adalah … m².", opsi: ["5,046", "5,400", "5,766", "5,846", "6,144"], kunci: 2, pembahasan: "Banyak papan = 2.250.000 / 150.000 = 15 papan. Luas tiap papan berbingkai = 0,62² = 0,3844 m². Luas total = 15 × 0,3844 = 5,766 m²." },
  { id: "PM-21", subtes: "PM", nomor: 21, bacaan: PM_TEKS_6, pertanyaan: "Misalkan ukuran masing-masing kaca penyusun sekat adalah 45 cm × 45 cm. Jika f adalah fungsi yang menyatakan total luas kaca penyusun sekat, f(x) = … m².", opsi: ["0,2015x", "0,2025x", "0,2045x", "0,2105x", "0,2205x"], kunci: 1, pembahasan: "45 cm = 0,45 m. Luas satu kaca = 0,45 × 0,45 = 0,2025 m², sehingga f(x) = 0,2025x." },
  { id: "PM-22", subtes: "PM", nomor: 22, bacaan: PM_TEKS_6, pertanyaan: "Misalkan x = 3 × 8 (8 baris ke atas, 3 kolom), ukuran masing-masing kaca yang tidak tertutup bingkai 42 cm × 42 cm, dan lebar bingkai kayu 8 cm. Tinggi ruangan adalah … m.", opsi: ["3,36", "3,48", "3,98", "4,02", "4,08"], kunci: 4, pembahasan: "Tinggi = 8 × 42 cm + 9 × 8 cm = 336 + 72 = 408 cm = 4,08 m." },
  { id: "PM-23", subtes: "PM", nomor: 23, bacaan: PM_TEKS_6, pertanyaan: "Misalkan x = 3 × 8, ukuran masing-masing kaca yang tidak tertutup bingkai 42 cm × 42 cm, dan lebar bingkai kayu 8 cm. Total tinggi bagian kaca saja (tanpa bingkai) adalah … m.", opsi: ["3,36", "3,48", "3,98", "4,02", "4,08"], kunci: 0, pembahasan: "Total bagian kaca tanpa bingkai untuk 8 baris = 8 × 42 cm = 336 cm = 3,36 m." },
  { id: "PM-24", subtes: "PM", nomor: 24, bacaan: PM_TEKS_6, pertanyaan: "Diketahui ukuran masing-masing kaca yang tidak tertutup bingkai 42 cm × 42 cm dan lebar bingkai kayu 8 cm. Biaya pemasangan tiap-tiap kaca sebesar Rp45.000,00. Jika total biaya pemasangan kaca adalah Rp1.215.000,00, ukuran sekat adalah … m.", opsi: ["1,26 × 3,78", "1,50 × 4,50", "1,56 × 4,56", "1,58 × 4,58", "1,62 × 4,62"], kunci: 1, pembahasan: "Jumlah kaca = 1.215.000 / 45.000 = 27 kaca (susunan 3 × 9). Ukuran efektif per unit (42 + 8) cm = 50 cm = 0,50 m. Ukuran sekat = (3 × 0,50) × (9 × 0,50) = 1,50 × 4,50 m." }
];

const BANK_SOAL = [...SOAL_PU, ...SOAL_PPU, ...SOAL_PBM, ...SOAL_PK, ...SOAL_LBI, ...SOAL_LBE, ...SOAL_PM];

// DATA MASTER AUTOCOMPLETE
const JURUSAN_SEKOLAH_LIST = [
  "IPA / MIPA",
  "IPS",
  "Bahasa & Budaya",
  "Keagamaan",
  "Kurikulum Merdeka (Umum)",
  "Teknik Komputer & Jaringan (TKJ)",
  "Rekayasa Perangkat Lunak (RPL)",
  "Multimedia / DKV",
  "Akuntansi & Keuangan Lembaga",
  "Otomatisasi & Tata Kelola Perkantoran",
  "Bisnis Daring & Pemasaran",
  "Farmasi Klinis & Komunitas",
  "Asisten Keperawatan",
  "Teknik Kendaraan Ringan",
  "Teknik Elektronika Industri"
];

const UNIVERSITAS_LIST = [
  "Universitas Indonesia (UI)",
  "Institut Teknologi Bandung (ITB)",
  "Universitas Gadjah Mada (UGM)",
  "Institut Pertanian Bogor (IPB University)",
  "Universitas Airlangga (UNAIR)",
  "Institut Teknologi Sepuluh Nopember (ITS)",
  "Universitas Diponegoro (UNDIP)",
  "Universitas Padjadjaran (UNPAD)",
  "Universitas Brawijaya (UB)",
  "Universitas Hasanuddin (UNHAS)",
  "Universitas Sebelas Maret (UNS)",
  "Universitas Pendidikan Indonesia (UPI)",
  "Universitas Negeri Yogyakarta (UNY)",
  "Universitas Negeri Semarang (UNNES)",
  "Universitas Negeri Malang (UM)",
  "Universitas Negeri Jakarta (UNJ)",
  "Universitas Negeri Surabaya (UNESA)",
  "Universitas Sumatera Utara (USU)",
  "Universitas Andalas (UNAND)",
  "Universitas Sriwijaya (UNSRI)",
  "Universitas Lampung (UNILA)",
  "Universitas Udayana (UNUD)",
  "Universitas Mataram (UNRAM)",
  "Universitas Jenderal Soedirman (UNSOED)",
  "Universitas Jember (UNEJ)",
  "Universitas Sultan Ageng Tirtayasa (UNTIRTA)",
  "UPN Veteran Jakarta",
  "UPN Veteran Yogyakarta",
  "UPN Veteran Jawa Timur",
  "UIN Syarif Hidayatullah Jakarta",
  "UIN Sunan Kalijaga Yogyakarta",
  "UIN Maulana Malik Ibrahim Malang",
  "Universitas Syiah Kuala (USK)",
  "Universitas Riau (UNRI)",
  "Universitas Lambung Mangkurat (ULM)",
  "Universitas Mulawarman (UNMUL)",
  "Universitas Sam Ratulangi (UNSRAT)",
  "Telkom University",
  "Universitas Bina Nusantara (BINUS)",
  "Universitas Trisakti",
  "Universitas Pelita Harapan (UPH)",
  "Universitas Tarumanagara (UNTAR)",
  "Universitas Katolik Indonesia Atma Jaya",
  "Universitas Gunadarma",
  "Universitas Muhammadiyah Yogyakarta (UMY)",
  "Universitas Islam Indonesia (UII)"
];

const JURUSAN_KULIAH_LIST = [
  "Kedokteran",
  "Kedokteran Gigi",
  "Farmasi",
  "Kesehatan Masyarakat",
  "Ilmu Keperawatan",
  "Gizi",
  "Teknik Informatika / Ilmu Komputer",
  "Sistem Informasi",
  "Teknik Elektro",
  "Teknik Sipil",
  "Teknik Industri",
  "Teknik Mesin",
  "Teknik Kimia",
  "Arsitektur",
  "Perencanaan Wilayah dan Kota",
  "Matematika",
  "Statistika",
  "Ilmu Aktuaria",
  "Fisika",
  "Kimia",
  "Biologi",
  "Hukum",
  "Manajemen",
  "Akuntansi",
  "Ilmu Ekonomi",
  "Bisnis Digital",
  "Psikologi",
  "Ilmu Komunikasi",
  "Hubungan Internasional",
  "Ilmu Politik",
  "Administrasi Publik",
  "Administrasi Bisnis",
  "Sosiologi",
  "Kriminologi",
  "Sastra Inggris",
  "Sastra Indonesia",
  "Sastra Jepang",
  "Desain Komunikasi Visual (DKV)",
  "Desain Produk",
  "Pendidikan Guru Sekolah Dasar (PGSD)",
  "Pendidikan Matematika",
  "Pendidikan Bahasa Inggris",
  "Agribisnis",
  "Agroteknologi",
  "Teknologi Pangan",
  "Ilmu Kelautan",
  "Kedokteran Hewan"
];

const WILAYAH_INDONESIA = {
  "DKI Jakarta": ["Jakarta Pusat", "Jakarta Utara", "Jakarta Barat", "Jakarta Selatan", "Jakarta Timur", "Kepulauan Seribu"],
  "Jawa Barat": ["Kota Depok", "Kota Bekasi", "Kabupaten Bekasi", "Kota Bogor", "Kabupaten Bogor", "Kota Bandung", "Kabupaten Bandung", "Kabupaten Bandung Barat", "Kota Cimahi", "Kota Cirebon", "Kabupaten Cirebon", "Kota Sukabumi", "Kabupaten Sukabumi", "Kota Tasikmalaya", "Kabupaten Tasikmalaya", "Kabupaten Karawang", "Kabupaten Purwakarta", "Kabupaten Subang", "Kabupaten Garut", "Kabupaten Sumedang"],
  "Banten": ["Kota Tangerang", "Kabupaten Tangerang", "Kota Tangerang Selatan", "Kota Serang", "Kabupaten Serang", "Kota Cilegon", "Kabupaten Lebak", "Kabupaten Pandeglang"],
  "Jawa Tengah": ["Kota Semarang", "Kabupaten Semarang", "Kota Surakarta (Solo)", "Kota Magelang", "Kabupaten Magelang", "Kota Pekalongan", "Kota Tegal", "Kabupaten Banyumas (Purwokerto)", "Kabupaten Klaten", "Kabupaten Kudus", "Kabupaten Jepara", "Kabupaten Cilacap"],
  "DI Yogyakarta": ["Kota Yogyakarta", "Kabupaten Sleman", "Kabupaten Bantul", "Kabupaten Kulon Progo", "Kabupaten Gunungkidul"],
  "Jawa Timur": ["Kota Surabaya", "Kota Malang", "Kabupaten Malang", "Kabupaten Sidoarjo", "Kabupaten Gresik", "Kota Kediri", "Kabupaten Jember", "Kabupaten Banyuwangi", "Kota Madiun", "Kota Batu", "Kabupaten Mojokerto"],
  "Sumatera Utara": ["Kota Medan", "Kota Binjai", "Kota Pematangsiantar", "Kabupaten Deli Serdang", "Kabupaten Karo"],
  "Sumatera Barat": ["Kota Padang", "Kota Bukittinggi", "Kota Payakumbuh", "Kabupaten Agam"],
  "Sumatera Selatan": ["Kota Palembang", "Kota Lubuklinggau", "Kota Prabumulih", "Kabupaten Banyuasin"],
  "Riau": ["Kota Pekanbaru", "Kota Dumai", "Kabupaten Kampar", "Kabupaten Siak"],
  "Lampung": ["Kota Bandar Lampung", "Kota Metro", "Kabupaten Lampung Selatan"],
  "Bali": ["Kota Denpasar", "Kabupaten Badung", "Kabupaten Gianyar", "Kabupaten Buleleng"],
  "Kalimantan Timur": ["Kota Samarinda", "Kota Balikpapan", "Kota Bontang", "Kabupaten Kutai Kartanegara"],
  "Kalimantan Selatan": ["Kota Banjarmasin", "Kota Banjarbaru", "Kabupaten Banjar"],
  "Sulawesi Selatan": ["Kota Makassar", "Kota Parepare", "Kabupaten Gowa", "Kabupaten Maros"]
};

const SUBTES_CONFIG = [
  { id: "PU", nama: "Penalaran Umum", durasiDetik: 30 * 60, deskripsi: "Penalaran induktif, deduktif, dan kuantitatif" },
  { id: "PPU", nama: "Pengetahuan & Pemahaman Umum", durasiDetik: 15 * 60, deskripsi: "Pemahaman makna kata, kalimat, dan wacana" },
  { id: "PBM", nama: "Pemahaman Bacaan & Menulis", durasiDetik: 25 * 60, deskripsi: "Ejaan, kalimat efektif, dan kepaduan paragraf" },
  { id: "PK", nama: "Pengetahuan Kuantitatif", durasiDetik: 20 * 60, deskripsi: "Aljabar, geometri, fungsi, dan kecukupan data" },
  { id: "LBI", nama: "Literasi dalam Bahasa Indonesia", durasiDetik: 45 * 60, deskripsi: "Analisis teks ilmiah, sosial, dan sastra" },
  { id: "LBE", nama: "Literasi dalam Bahasa Inggris", durasiDetik: 30 * 60, deskripsi: "Reading comprehension & critical analysis" },
  { id: "PM", nama: "Penalaran Matematika", durasiDetik: 30 * 60, deskripsi: "Pemodelan matematika dalam konteks nyata" }
];

// KOMPONEN SEARCHABLE AUTOCOMPLETE
function SearchableSelect({ label, value, onChange, options, placeholder, icon: Icon, disabled = false, allowCustom = true }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value || "");
  const containerRef = useRef(null);

  useEffect(() => {
    setQuery(value || "");
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((opt) => opt.toLowerCase().includes(q));
  }, [options, query]);

  return (
    <div ref={containerRef} className="relative">
      {label && <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>}
      <div className="relative">
        {Icon && <Icon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />}
        <input
          type="text"
          disabled={disabled}
          value={query}
          placeholder={placeholder}
          onFocus={() => !disabled && setOpen(true)}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            setOpen(true);
            if (allowCustom) onChange(val);
          }}
          className={`w-full ${Icon ? "pl-9" : "pl-3.5"} pr-8 py-2.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition ${
            disabled ? "bg-slate-100 text-slate-400 cursor-not-allowed" : ""
          }`}
        />
        {query && !disabled && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onChange("");
              setOpen(true);
            }}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {open && !disabled && (
        <div className="absolute z-30 mt-1.5 w-full max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg py-1">
          {filtered.length > 0 ? (
            filtered.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setQuery(opt);
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 text-sm flex items-center justify-between hover:bg-blue-50 transition ${
                  value === opt ? "bg-blue-50 text-blue-700 font-semibold" : "text-slate-700"
                }`}
              >
                <span>{opt}</span>
                {value === opt && <Check className="w-4 h-4 text-blue-600" />}
              </button>
            ))
          ) : (
            <div className="px-3.5 py-2.5 text-xs text-slate-500">
              {allowCustom ? `Gunakan "${query}" sebagai pilihan khusus` : "Tidak ditemukan dalam daftar"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// KOMPONEN SVG DIAGRAM INLINE
function DiagramViewer({ svgType }) {
  if (!svgType) return null;

  if (svgType === "pu_chart_keuangan") {
    const years = [2019, 2020, 2021, 2022, 2023];
    const belanja = [20, 30, 20, 30, 35];
    const pendapatan = [15, 20, 25, 35, 40];
    const xPos = (i) => 60 + i * 65;
    const yPos = (v) => 170 - v * 3.2;

    const pathB = belanja.map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${yPos(v)}`).join(" ");
    const pathP = pendapatan.map((v, i) => `${i === 0 ? "M" : "L"} ${xPos(i)} ${yPos(v)}`).join(" ");

    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <svg viewBox="0 0 380 220" className="w-full max-w-md h-auto">
          {[10, 20, 30, 40].map((v) => (
            <g key={v}>
              <line x1="45" y1={yPos(v)} x2="345" y2={yPos(v)} stroke="#cbd5e1" strokeDasharray="3 3" />
              <text x="38" y={yPos(v) + 4} textAnchor="end" fontSize="10" fill="#475569">{v}</text>
            </g>
          ))}
          <line x1="45" y1="170" x2="345" y2="170" stroke="#334155" strokeWidth="1.5" />
          <line x1="45" y1="25" x2="45" y2="170" stroke="#334155" strokeWidth="1.5" />
          <text x="15" y="100" transform="rotate(-90 15 100)" textAnchor="middle" fontSize="10" fill="#334155" fontWeight="600">P &amp; B (juta / satuan)</text>
          {years.map((yr, i) => (
            <text key={yr} x={xPos(i)} y="186" textAnchor="middle" fontSize="10" fill="#334155">{yr}</text>
          ))}
          <path d={pathB} fill="none" stroke="#2563eb" strokeWidth="2.5" />
          <path d={pathP} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
          {belanja.map((v, i) => (
            <circle key={`b-${i}`} cx={xPos(i)} cy={yPos(v)} r="4.5" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
          ))}
          {pendapatan.map((v, i) => (
            <circle key={`p-${i}`} cx={xPos(i)} cy={yPos(v)} r="4.5" fill="#f59e0b" stroke="#fff" strokeWidth="1.5" />
          ))}
          <g transform="translate(85, 198)">
            <circle cx="0" cy="4" r="4" fill="#2563eb" />
            <text x="8" y="8" fontSize="10" fill="#1e293b">Belanja (B) / Bisnis</text>
            <circle cx="120" cy="4" r="4" fill="#f59e0b" />
            <text x="128" y="8" fontSize="10" fill="#1e293b">Pendapatan (P) / Ekonomi</text>
          </g>
        </svg>
      </div>
    );
  }

  if (svgType === "pu_pie_kue") {
    const slices = [
      { label: "Tepung", pct: 36, color: "#16a34a" },
      { label: "Gula", pct: 18, color: "#ec4899" },
      { label: "Susu", pct: 26, color: "#94a3b8" },
      { label: "Mentega", pct: 12, color: "#f59e0b" },
      { label: "Garam", pct: 8, color: "#2563eb" }
    ];
    let cum = 0;
    const cx = 110, cy = 100, r = 72;
    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <div className="text-xs font-bold text-slate-700 mb-2">Persentase Kandungan Bahan Kue</div>
        <svg viewBox="0 0 340 200" className="w-full max-w-sm h-auto">
          {slices.map((s) => {
            const startAngle = (cum / 100) * 2 * Math.PI - Math.PI / 2;
            cum += s.pct;
            const endAngle = (cum / 100) * 2 * Math.PI - Math.PI / 2;
            const x1 = cx + r * Math.cos(startAngle);
            const y1 = cy + r * Math.sin(startAngle);
            const x2 = cx + r * Math.cos(endAngle);
            const y2 = cy + r * Math.sin(endAngle);
            const large = s.pct > 50 ? 1 : 0;
            const midAngle = (startAngle + endAngle) / 2;
            const lx = cx + (r * 0.62) * Math.cos(midAngle);
            const ly = cy + (r * 0.62) * Math.sin(midAngle);
            return (
              <g key={s.label}>
                <path d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`} fill={s.color} stroke="#fff" strokeWidth="1.5" />
                <text x={lx} y={ly + 3} textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">{s.pct}%</text>
              </g>
            );
          })}
          {slices.map((s, idx) => (
            <g key={`leg-${s.label}`} transform={`translate(215, ${40 + idx * 24})`}>
              <rect width="12" height="12" rx="2" fill={s.color} />
              <text x="18" y="10" fontSize="11" fill="#334155">{s.label} ({s.pct}%)</text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (svgType === "pk_grid_persegi") {
    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <svg viewBox="0 0 260 240" className="w-60 h-auto">
          {/* Blok kiri 2x4 */}
          {[0, 1, 2, 3].map((row) =>
            [0, 1].map((col) => (
              <rect
                key={`l-${row}-${col}`}
                x={40 + col * 40}
                y={20 + row * 40}
                width="40"
                height="40"
                fill="#ffffff"
                stroke="#1e293b"
                strokeWidth="1.8"
              />
            ))
          )}
          {/* Blok kanan bawah 2x1 */}
          {[2, 3].map((col) => (
            <rect
              key={`r-${col}`}
              x={40 + col * 40}
              y={140}
              width="40"
              height="40"
              fill="#ffffff"
              stroke="#1e293b"
              strokeWidth="1.8"
            />
          ))}
          <text x="32" y="24" fontSize="9" textAnchor="end" fill="#475569">(0,4)</text>
          <text x="80" y="14" fontSize="9" textAnchor="middle" fill="#475569">(1,4)</text>
          <text x="125" y="14" fontSize="9" textAnchor="middle" fill="#475569">(2,4)</text>
          <text x="32" y="185" fontSize="9" textAnchor="end" fill="#475569">(0,0)</text>
          <text x="120" y="196" fontSize="9" textAnchor="middle" fill="#475569">(2,0)</text>
          <text x="200" y="196" fontSize="9" textAnchor="middle" fill="#475569">(4,0)</text>
        </svg>
      </div>
    );
  }

  if (svgType === "pk_segitiga_klm") {
    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <svg viewBox="0 0 280 180" className="w-72 h-auto">
          <polygon points="50,140 220,140 165,35" fill="#eff6ff" stroke="#1e40af" strokeWidth="2" />
          <line x1="165" y1="35" x2="165" y2="140" stroke="#64748b" strokeDasharray="4 3" />
          <circle cx="50" cy="140" r="3.5" fill="#1e40af" />
          <circle cx="220" cy="140" r="3.5" fill="#1e40af" />
          <circle cx="165" cy="35" r="3.5" fill="#1e40af" />
          <text x="45" y="158" fontSize="11" fontWeight="600" fill="#1e293b">K (2, 3)</text>
          <text x="200" y="158" fontSize="11" fontWeight="600" fill="#1e293b">L (8, 3)</text>
          <text x="165" y="25" fontSize="11" fontWeight="600" textAnchor="middle" fill="#1e293b">M (6, 8)</text>
        </svg>
      </div>
    );
  }

  if (svgType === "lbi_fluida") {
    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <svg viewBox="0 0 300 200" className="w-72 h-auto">
          <line x1="60" y1="25" x2="60" y2="165" stroke="#1e293b" strokeWidth="1.8" />
          <line x1="60" y1="165" x2="260" y2="165" stroke="#1e293b" strokeWidth="1.8" />
          <line x1="60" y1="165" x2="230" y2="85" stroke="#2563eb" strokeWidth="2.2" />
          <line x1="60" y1="105" x2="230" y2="35" stroke="#0f172a" strokeWidth="2.2" />
          <text x="52" y="109" textAnchor="end" fontSize="11" fontWeight="600" fill="#0f172a">σ₀</text>
          <text x="20" y="95" transform="rotate(-90 20 95)" textAnchor="middle" fontSize="10" fill="#334155">Tegangan geser σ</text>
          <text x="160" y="185" textAnchor="middle" fontSize="10" fill="#334155">Laju regangan geser s</text>
          <text x="155" y="55" fontSize="10" fontWeight="600" fill="#0f172a">Fluida Bingham</text>
          <text x="180" y="125" fontSize="10" fontWeight="600" fill="#2563eb">Fluida Newtonian</text>
        </svg>
      </div>
    );
  }

  if (svgType === "pm_lampu_bayangan") {
    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <svg viewBox="0 0 340 210" className="w-80 h-auto">
          {/* Bidang tanah */}
          <polygon points="30,175 180,105 320,145 170,205" fill="#e2e8f0" opacity="0.6" />
          {/* Bayangan papan */}
          <polygon points="105,158 145,195 270,152 195,128" fill="#94a3b8" opacity="0.55" stroke="#475569" strokeWidth="1" />
          {/* Tiang lampu */}
          <line x1="80" y1="25" x2="80" y2="145" stroke="#1e293b" strokeWidth="3" />
          <circle cx="80" cy="23" r="5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
          <text x="68" y="18" fontSize="10" fontWeight="600" fill="#1e293b">Lampu</text>
          <text x="68" y="148" fontSize="10" fill="#1e293b">L</text>
          {/* Papan pengumuman CDEF */}
          <line x1="115" y1="55" x2="115" y2="135" stroke="#334155" strokeWidth="2" />
          <line x1="160" y1="45" x2="160" y2="118" stroke="#334155" strokeWidth="2" />
          <polygon points="115,55 160,45 160,82 115,92" fill="#fde047" stroke="#854d0e" strokeWidth="1.5" />
          {/* Sinar */}
          <line x1="80" y1="23" x2="270" y2="152" stroke="#475569" strokeDasharray="3 3" strokeWidth="1" />
          <line x1="80" y1="23" x2="145" y2="195" stroke="#475569" strokeDasharray="3 3" strokeWidth="1" />
          <text x="106" y="55" fontSize="9" fontWeight="700">E</text>
          <text x="163" y="45" fontSize="9" fontWeight="700">F</text>
          <text x="106" y="95" fontSize="9" fontWeight="700">D</text>
          <text x="163" y="85" fontSize="9" fontWeight="700">C</text>
          <text x="106" y="142" fontSize="9" fontWeight="700">A</text>
          <text x="163" y="126" fontSize="9" fontWeight="700">B</text>
          <text x="138" y="203" fontSize="9" fontWeight="700">E'</text>
          <text x="273" y="155" fontSize="9" fontWeight="700">F'</text>
          <text x="195" y="125" fontSize="9" fontWeight="700">C'</text>
          <text x="98" y="162" fontSize="9" fontWeight="700">D'</text>
        </svg>
      </div>
    );
  }

  if (svgType === "pm_stok_minyak") {
    const data = [
      { day: "Senin", pasokan: 6, terjual: 4 },
      { day: "Selasa", pasokan: 14, terjual: 12 },
      { day: "Rabu", pasokan: 10, terjual: 8 },
      { day: "Kamis", pasokan: 8, terjual: 14 },
      { day: "Jumat", pasokan: 10, terjual: 8 },
      { day: "Sabtu", pasokan: 12, terjual: 14 },
      { day: "Minggu", pasokan: 10, terjual: 10 }
    ];
    return (
      <div className="my-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center">
        <div className="text-xs font-bold text-slate-700 mb-2">Stok Minyak Harian dalam Satu Minggu (kl)</div>
        <svg viewBox="0 0 400 200" className="w-full max-w-md h-auto">
          {[0, 4, 8, 12, 16].map((v) => {
            const y = 160 - v * 8.5;
            return (
              <g key={v}>
                <line x1="35" y1={y} x2="385" y2={y} stroke="#cbd5e1" strokeWidth="1" />
                <text x="30" y={y + 3} textAnchor="end" fontSize="9" fill="#475569">{v}</text>
              </g>
            );
          })}
          {data.map((d, i) => {
            const x = 48 + i * 48;
            const hP = d.pasokan * 8.5;
            const hT = d.terjual * 8.5;
            return (
              <g key={d.day}>
                <rect x={x} y={160 - hP} width="14" height={hP} fill="#2563eb" rx="2" />
                <rect x={x + 16} y={160 - hT} width="14" height={hT} fill="#be185d" rx="2" />
                <text x={x + 15} y="174" textAnchor="middle" fontSize="9" fill="#334155">{d.day}</text>
              </g>
            );
          })}
          <g transform="translate(130, 186)">
            <rect width="10" height="10" fill="#2563eb" rx="2" />
            <text x="14" y="9" fontSize="10" fill="#1e293b">Pasokan</text>
            <rect x="80" width="10" height="10" fill="#be185d" rx="2" />
            <text x="94" y="9" fontSize="10" fill="#1e293b">Terjual</text>
          </g>
        </svg>
      </div>
    );
  }

  return null;
}

// HELPER FORMAT WAKTU
function formatTimer(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function App() {
  // Navigation Page: 'onboarding' | 'program' | 'exam' | 'result'
  const [page, setPage] = useState("onboarding");
  const [step, setStep] = useState(1);
  const [toastMsg, setToastMsg] = useState("");

  // Onboarding Form State
  const [profile, setProfile] = useState({
    statusSiswa: "Siswa SMA/MA",
    asalSekolah: "",
    tahunLulus: "2027",
    jurusanSekolah: "IPA / MIPA",
    jalurMasuk: "SNBT",
    tahunMasuk: "2027",
    kampusImpian: "Universitas Indonesia (UI)",
    jurusanImpian: "Teknik Informatika / Ilmu Komputer",
    targetSkor: 700,
    kendalaBelajar: [],
    subtesPrioritas: ["PK", "PM"],
    durasiBelajar: "1–2 jam / hari",
    provinsi: "Jawa Barat",
    kotaKabupaten: "Kota Depok",
    kecamatan: "",
    kodePos: "",
    alamatDetail: "",
    sumberInfo: "Instagram Kama School",
    kodeReferral: ""
  });

  // Program Selection State
  const [selectedProgram, setSelectedProgram] = useState(null); // 'gratis' | 'berbayar'
  const [attemptsUsed, setAttemptsUsed] = useState(() => {
    try {
      const saved = localStorage.getItem("kama_tryout_free_attempts");
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [uploads, setUploads] = useState({
    followSosmed: null,
    igStory: null,
    threadsEngage: null
  });
  const [paymentMethod, setPaymentMethod] = useState("QRIS");
  const [paidConfirmed, setPaidConfirmed] = useState(false);

  // Exam State
  const [activeSubtesIdx, setActiveSubtesIdx] = useState(0);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SUBTES_CONFIG[0].durasiDetik);
  const [answers, setAnswers] = useState({}); // { [soalId]: number | string | array }
  const [raguRagu, setRaguRagu] = useState({}); // { [soalId]: boolean }
  const [demoNotice, setDemoNotice] = useState(false);

  // Result Review Filter
  const [reviewSubtes, setReviewSubtes] = useState("ALL");
  const [reviewStatus, setReviewStatus] = useState("ALL");

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3500);
  };

  const questionsBySubtes = useMemo(() => {
    const map = {};
    SUBTES_CONFIG.forEach((s) => {
      map[s.id] = BANK_SOAL.filter((q) => q.subtes === s.id);
    });
    return map;
  }, []);

  const currentSubtes = SUBTES_CONFIG[activeSubtesIdx];
  const currentQuestions = questionsBySubtes[currentSubtes.id] || [];
  const currentQuestion = currentQuestions[activeQuestionIdx];

  // Strict Blocking Time Countdown
  useEffect(() => {
    if (page !== "exam") return;
    if (timeLeft <= 0) {
      // Auto save & advance to next subtest or finish
      if (activeSubtesIdx < SUBTES_CONFIG.length - 1) {
        const nextIdx = activeSubtesIdx + 1;
        setActiveSubtesIdx(nextIdx);
        setActiveQuestionIdx(0);
        setTimeLeft(SUBTES_CONFIG[nextIdx].durasiDetik);
        showToast(`Waktu ${SUBTES_CONFIG[activeSubtesIdx].nama} habis! Otomatis lanjut ke ${SUBTES_CONFIG[nextIdx].nama}.`);
      } else {
        finishExam();
      }
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [page, timeLeft, activeSubtesIdx]);

  const finishExam = () => {
    if (selectedProgram === "gratis") {
      const next = attemptsUsed + 1;
      setAttemptsUsed(next);
      try {
        localStorage.setItem("kama_tryout_free_attempts", String(next));
      } catch {
        // ignore storage restrictions
      }
    }
    setPage("result");
    showToast("Ujian selesai! Jawaban Anda telah disimpan.");
  };

  const startExam = (progType) => {
    setSelectedProgram(progType);
    setAnswers({});
    setRaguRagu({});
    setActiveSubtesIdx(0);
    setActiveQuestionIdx(0);
    setTimeLeft(SUBTES_CONFIG[0].durasiDetik);
    setDemoNotice(false);
    setPage("exam");
  };

  const handleFileUpload = (key, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploads((prev) => ({
        ...prev,
        [key]: { name: file.name, preview: e.target.result }
      }));
    };
    reader.readAsDataURL(file);
  };

  const allFreeUploadsReady = uploads.followSosmed && uploads.igStory && uploads.threadsEngage;

  // Evaluate Answer Helper
  const isQuestionCorrect = (q, ans) => {
    if (ans === undefined || ans === null || ans === "") return null; // unanswered
    if (q.type === "isian") {
      return String(ans).trim().toLowerCase() === String(q.kunciIsian).trim().toLowerCase();
    }
    if (q.type === "table_boolean") {
      if (!Array.isArray(ans) || ans.length !== q.kunciTabel.length) return null;
      if (ans.some((v) => !v)) return null;
      return q.kunciTabel.every((k, i) => ans[i] === k);
    }
    return ans === q.kunci;
  };

  // Compute Results
  const resultsSummary = useMemo(() => {
    if (page !== "result") return null;
    let totalBenar = 0;
    let totalSalah = 0;
    let totalKosong = 0;
    const perSubtes = SUBTES_CONFIG.map((sub) => {
      const qs = questionsBySubtes[sub.id] || [];
      let benar = 0;
      let salah = 0;
      let kosong = 0;
      qs.forEach((q) => {
        const res = isQuestionCorrect(q, answers[q.id]);
        if (res === true) benar++;
        else if (res === false) salah++;
        else kosong++;
      });
      totalBenar += benar;
      totalSalah += salah;
      totalKosong += kosong;
      // Skala UTBK 100 - 1000
      const ratio = qs.length > 0 ? benar / qs.length : 0;
      const skor = Math.round(100 + ratio * 900);
      return { ...sub, total: qs.length, benar, salah, kosong, skor };
    });
    const skorTotal = Math.round(perSubtes.reduce((acc, s) => acc + s.skor, 0) / perSubtes.length);
    return { perSubtes, totalBenar, totalSalah, totalKosong, totalSoal: BANK_SOAL.length, skorTotal };
  }, [page, answers, questionsBySubtes]);

  const toggleArrayField = (field, val) => {
    setProfile((prev) => {
      const arr = prev[field];
      return {
        ...prev,
        [field]: arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
      };
    });
  };

  const handleNextStep = () => {
    if (step === 1 && !profile.asalSekolah.trim()) {
      showToast("Mohon isi Asal Sekolah terlebih dahulu.");
      return;
    }
    if (step === 2 && (!profile.kampusImpian.trim() || !profile.jurusanImpian.trim())) {
      showToast("Mohon pilih Kampus Impian dan Jurusan Impian.");
      return;
    }
    if (step < 4) setStep(step + 1);
    else setPage("program");
  };

  const filteredReviewQuestions = useMemo(() => {
    if (page !== "result") return [];
    return BANK_SOAL.filter((q) => {
      if (reviewSubtes !== "ALL" && q.subtes !== reviewSubtes) return false;
      const res = isQuestionCorrect(q, answers[q.id]);
      if (reviewStatus === "BENAR" && res !== true) return false;
      if (reviewStatus === "SALAH" && res !== false) return false;
      if (reviewStatus === "KOSONG" && res !== null) return false;
      return true;
    });
  }, [page, reviewSubtes, reviewStatus, answers]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-blue-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-sm font-medium animate-bounce">
          <AlertCircle className="w-4 h-4 text-blue-300 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Brand Header (Hidden during active exam for clean focus, replaced by Exam Header) */}
      {page !== "exam" && (
        <header className="bg-blue-900 text-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-inner">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">Kama TryOut</h1>
                <p className="text-xs text-blue-200">Platform Try Out UTBK-SNBT • Kama School</p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs bg-blue-800/80 px-3 py-1.5 rounded-full border border-blue-700">
              <ShieldCheck className="w-4 h-4 text-blue-300" />
              <span>Sistem Blocking Time UTBK-SNBT</span>
            </div>
          </div>
        </header>
      )}

      {/* ==================== 1. ONBOARDING 4 LANGKAH ==================== */}
      {page === "onboarding" && (
        <main className="max-w-3xl mx-auto px-4 py-8 sm:py-10">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center text-xs font-semibold text-blue-900 mb-2">
              <span>Langkah {step} dari 4</span>
              <span>{step * 25}% Selesai</span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300 rounded-full"
                style={{ width: `${step * 25}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-blue-900">Profil Akademik Saat Ini</h2>
                  <p className="text-sm text-slate-500 mt-1">Lengkapi data pendidikan Anda untuk personalisasi target UTBK.</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Status Siswa</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {["Siswa SMA/MA", "Siswa SMK", "Gap Year", "Mahasiswa", "Sudah Bekerja", "Lainnya"].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setProfile({ ...profile, statusSiswa: st })}
                        className={`px-3 py-2.5 rounded-xl text-sm font-medium border text-left transition ${
                          profile.statusSiswa === st
                            ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                            : "bg-white text-slate-700 border-slate-200 hover:border-blue-400"
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Asal Sekolah *</label>
                  <input
                    type="text"
                    value={profile.asalSekolah}
                    onChange={(e) => setProfile({ ...profile, asalSekolah: e.target.value })}
                    placeholder="Contoh: SMAN 1 Depok"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Perkiraan Tahun Lulus</label>
                    <select
                      value={profile.tahunLulus}
                      onChange={(e) => setProfile({ ...profile, tahunLulus: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {["2024", "2025", "2026", "2027", "2028", "2029"].map((yr) => (
                        <option key={yr} value={yr}>{yr}</option>
                      ))}
                    </select>
                  </div>
                  <SearchableSelect
                    label="Jurusan Sekolah (Otomatis)"
                    value={profile.jurusanSekolah}
                    onChange={(val) => setProfile({ ...profile, jurusanSekolah: val })}
                    options={JURUSAN_SEKOLAH_LIST}
                    placeholder="Ketik / pilih jurusan..."
                    icon={BookOpen}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-blue-900">Target Kampus &amp; Jurusan Impian</h2>
                  <p className="text-sm text-slate-500 mt-1">Ketik untuk mencari kampus dan program studi tujuan Anda secara otomatis.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jalur Masuk Utama</label>
                    <select
                      value={profile.jalurMasuk}
                      onChange={(e) => setProfile({ ...profile, jalurMasuk: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {["SNBT", "SNBP", "Seleksi Mandiri PTN", "PTS / Beasiswa", "Kedinasan"].map((j) => (
                        <option key={j} value={j}>{j}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tahun Masuk Kuliah</label>
                    <select
                      value={profile.tahunMasuk}
                      onChange={(e) => setProfile({ ...profile, tahunMasuk: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {["2026", "2027", "2028", "2029"].map((yr) => (
                        <option key={yr} value={yr}>{yr}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <SearchableSelect
                  label="Kampus Impian (Otomatis) *"
                  value={profile.kampusImpian}
                  onChange={(val) => setProfile({ ...profile, kampusImpian: val })}
                  options={UNIVERSITAS_LIST}
                  placeholder="Ketik nama universitas..."
                  icon={Building2}
                />

                <SearchableSelect
                  label="Jurusan Impian (Otomatis) *"
                  value={profile.jurusanImpian}
                  onChange={(val) => setProfile({ ...profile, jurusanImpian: val })}
                  options={JURUSAN_KULIAH_LIST}
                  placeholder="Ketik nama program studi..."
                  icon={Target}
                />

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="text-sm font-semibold text-slate-700">Target Skor UTBK</label>
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-lg">{profile.targetSkor}</span>
                  </div>
                  <input
                    type="range"
                    min="400"
                    max="950"
                    step="10"
                    value={profile.targetSkor}
                    onChange={(e) => setProfile({ ...profile, targetSkor: Number(e.target.value) })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>400</span>
                    <span>650</span>
                    <span>950</span>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-blue-900">Preferensi &amp; Kendala Belajar</h2>
                  <p className="text-sm text-slate-500 mt-1">Bantu kami memahami fokus peningkatan skor Anda.</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Kendala Belajar Terbesar (pilih yang sesuai)</label>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Manajemen waktu saat ujian",
                      "Kurang paham konsep dasar",
                      "Sulit konsisten belajar",
                      "Cepat lupa materi",
                      "Soal HOTS & penalaran panjang",
                      "Kurang latihan try out"
                    ].map((k) => {
                      const active = profile.kendalaBelajar.includes(k);
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => toggleArrayField("kendalaBelajar", k)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition ${
                            active
                              ? "bg-blue-600 text-white border-blue-600"
                              : "bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-400"
                          }`}
                        >
                          {k}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Subtes UTBK yang Ingin Ditingkatkan</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SUBTES_CONFIG.map((s) => {
                      const active = profile.subtesPrioritas.includes(s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleArrayField("subtesPrioritas", s.id)}
                          className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border text-left flex items-center justify-between transition ${
                            active
                              ? "bg-blue-50 text-blue-800 border-blue-600 font-semibold"
                              : "bg-white text-slate-700 border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          <span>{s.nama} ({s.id})</span>
                          {active && <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Durasi Belajar Harian</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {["< 1 jam / hari", "1–2 jam / hari", "2–4 jam / hari", "> 4 jam / hari"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setProfile({ ...profile, durasiBelajar: d })}
                        className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition ${
                          profile.durasiBelajar === d
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-slate-700 border-slate-200 hover:border-blue-400"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h2 className="text-xl font-bold text-blue-900">Domisili &amp; Konfirmasi</h2>
                  <p className="text-sm text-slate-500 mt-1">Pilih Provinsi untuk memfilter daftar Kota/Kabupaten secara otomatis.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <SearchableSelect
                    label="Provinsi (Otomatis)"
                    value={profile.provinsi}
                    onChange={(val) => {
                      const cities = WILAYAH_INDONESIA[val] || [];
                      setProfile({
                        ...profile,
                        provinsi: val,
                        kotaKabupaten: cities[0] || ""
                      });
                    }}
                    options={Object.keys(WILAYAH_INDONESIA)}
                    placeholder="Pilih provinsi..."
                    icon={MapPin}
                    allowCustom={false}
                  />
                  <SearchableSelect
                    label="Kota / Kabupaten (Otomatis)"
                    value={profile.kotaKabupaten}
                    onChange={(val) => setProfile({ ...profile, kotaKabupaten: val })}
                    options={WILAYAH_INDONESIA[profile.provinsi] || []}
                    placeholder="Pilih kota/kabupaten..."
                    icon={MapPin}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kecamatan</label>
                    <input
                      type="text"
                      value={profile.kecamatan}
                      onChange={(e) => setProfile({ ...profile, kecamatan: e.target.value })}
                      placeholder="Contoh: Sukmajaya"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kode Pos</label>
                    <input
                      type="text"
                      value={profile.kodePos}
                      onChange={(e) => setProfile({ ...profile, kodePos: e.target.value })}
                      placeholder="Contoh: 16412"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Detail Alamat</label>
                  <input
                    type="text"
                    value={profile.alamatDetail}
                    onChange={(e) => setProfile({ ...profile, alamatDetail: e.target.value })}
                    placeholder="Nama jalan, nomor rumah, RT/RW"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Sumber Info</label>
                    <select
                      value={profile.sumberInfo}
                      onChange={(e) => setProfile({ ...profile, sumberInfo: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                    >
                      {["Instagram Kama School", "TikTok Kama School", "Threads Kama School", "Teman / Keluarga", "Sekolah / Guru", "Lainnya"].map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kode Referral (Opsional)</label>
                    <input
                      type="text"
                      value={profile.kodeReferral}
                      onChange={(e) => setProfile({ ...profile, kodeReferral: e.target.value })}
                      placeholder="Masukkan kode jika ada"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 flex items-center gap-1.5 transition"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali
                </button>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleNextStep}
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm flex items-center gap-2 transition"
              >
                {step < 4 ? (
                  <>
                    Lanjutkan <ChevronRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Mulai Belajar <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ==================== 2. HALAMAN PILIHAN PROGRAM (GRATIS & BERBAYAR) ==================== */}
      {page === "program" && (
        <main className="max-w-5xl mx-auto px-4 py-8 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
            <div>
              <h2 className="text-2xl font-bold text-blue-900">Pilih Program Try Out UTBK-SNBT</h2>
              <p className="text-sm text-slate-500 mt-1">
                Target Anda: <span className="font-semibold text-blue-800">{profile.jurusanImpian}</span> — {profile.kampusImpian} (Skor {profile.targetSkor})
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPage("onboarding")}
              className="self-start text-xs font-semibold text-blue-700 hover:underline flex items-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Ubah Profil
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {/* KARTU PROGRAM GRATIS */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-7 flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 mb-2">
                    Paket Gratis • Batas 3x Mengulang
                  </span>
                  <h3 className="text-xl font-bold text-blue-900">Try Out Gratis Kama School</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-blue-600">Rp0</div>
                  <div className="text-xs text-slate-500">Sisa kuota: {Math.max(0, 3 - attemptsUsed)}/3x</div>
                </div>
              </div>

              <p className="text-sm text-slate-600 mb-5">
                Akses lengkap 7 subtes UTBK-SNBT ({BANK_SOAL.length} soal) dengan sistem blocking time asli. Wajib mengunggah bukti screenshot syarat berikut:
              </p>

              <div className="space-y-3.5 mb-6">
                {[
                  {
                    key: "followSosmed",
                    title: "1. Follow Instagram, TikTok, & Threads Kama School",
                    desc: "Unggah screenshot bukti sudah follow ketiga akun @kama.school"
                  },
                  {
                    key: "igStory",
                    title: "2. Unggah Foto / Repost di Instagram Story",
                    desc: "Unggah screenshot bukti repost info Try Out di IG Story Anda"
                  },
                  {
                    key: "threadsEngage",
                    title: "3. Like & Komentar di Threads Kama School",
                    desc: "Unggah screenshot bukti like dan komentar di postingan Threads Kama School"
                  }
                ].map((item) => {
                  const uploaded = uploads[item.key];
                  return (
                    <div
                      key={item.key}
                      className={`p-3.5 rounded-xl border transition ${
                        uploaded ? "bg-emerald-50/60 border-emerald-200" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="text-xs font-bold text-slate-800">{item.title}</div>
                          <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
                        </div>
                        {uploaded && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                            <FileCheck2 className="w-3.5 h-3.5" /> Terverifikasi
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-center gap-3">
                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-700 transition">
                          <Upload className="w-3.5 h-3.5" />
                          <span>{uploaded ? "Ganti File" : "Pilih Screenshot"}</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(item.key, e.target.files?.[0])}
                          />
                        </label>
                        {uploaded && (
                          <div className="flex items-center gap-2 min-w-0">
                            <img src={uploaded.preview} alt="preview" className="w-8 h-8 rounded object-cover border border-slate-300 shrink-0" />
                            <span className="text-xs text-slate-600 truncate">{uploaded.name}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={!allFreeUploadsReady || attemptsUsed >= 3}
                onClick={() => startExam("gratis")}
                className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
                  allFreeUploadsReady && attemptsUsed < 3
                    ? "bg-blue-600 hover:bg-blue-700 text-white shadow-sm"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {attemptsUsed >= 3 ? (
                  <>Kuota Gratis 3x Telah Habis</>
                ) : !allFreeUploadsReady ? (
                  <>
                    <Lock className="w-4 h-4" /> Lengkapi 3 Bukti untuk Mulai
                  </>
                ) : (
                  <>
                    Daftar &amp; Mulai Try Out Gratis <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

            {/* KARTU PROGRAM BERBAYAR */}
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl shadow-md p-6 sm:p-7 flex flex-col relative overflow-hidden">
              <div className="flex items-start justify-between gap-2 mb-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white mb-2">
                    Paket Premium • Akses Tanpa Batas
                  </span>
                  <h3 className="text-xl font-bold">Program Berbayar (VIP)</h3>
                </div>
                <div className="text-right">
                  <div className="text-xs line-through text-blue-300">Rp75.000</div>
                  <div className="text-2xl font-extrabold text-white">Rp29.000</div>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-blue-100 mb-6">
                {[
                  "Tanpa syarat unggah bukti media sosial (langsung aktif)",
                  "Bebas mengulang Try Out tanpa batas (Unlimited)",
                  "Analisis peluang lolos Kampus & Jurusan Impian otomatis",
                  "Pembahasan lengkap seluruh 7 subtes beserta grafik & rumus"
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-300 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-blue-950/50 border border-blue-700/60 rounded-xl p-4 mb-5 space-y-3">
                <div className="text-xs font-semibold text-blue-200 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4" /> Metode Pembayaran (Simulasi Checkout)
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["QRIS", "Virtual Account", "E-Wallet"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      disabled={paidConfirmed}
                      onClick={() => setPaymentMethod(m)}
                      className={`py-2 px-2 rounded-lg text-xs font-semibold border transition ${
                        paymentMethod === m
                          ? "bg-blue-600 border-blue-400 text-white"
                          : "bg-blue-900/60 border-blue-700 text-blue-200 hover:bg-blue-800"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                {!paidConfirmed ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPaidConfirmed(true);
                      showToast(`Pembayaran via ${paymentMethod} berhasil dikonfirmasi!`);
                    }}
                    className="w-full py-2 rounded-lg text-xs font-bold bg-white text-blue-900 hover:bg-blue-50 transition"
                  >
                    Konfirmasi Pembayaran Rp29.000
                  </button>
                ) : (
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-300 py-1">
                    <CheckCircle2 className="w-4 h-4" /> Pembayaran Lunas ({paymentMethod})
                  </div>
                )}
              </div>

              <button
                type="button"
                disabled={!paidConfirmed}
                onClick={() => startExam("berbayar")}
                className={`w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition ${
                  paidConfirmed
                    ? "bg-blue-500 hover:bg-blue-400 text-white shadow-sm"
                    : "bg-blue-950/60 text-blue-300/60 cursor-not-allowed border border-blue-800"
                }`}
              >
                {paidConfirmed ? (
                  <>
                    Mulai Try Out Sekarang <ChevronRight className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" /> Selesaikan Checkout untuk Mulai
                  </>
                )}
              </button>
            </div>
          </div>
        </main>
      )}

      {/* ==================== 3. HALAMAN UJIAN (STRICT BLOCKING TIME PER SUBTES) ==================== */}
      {page === "exam" && currentQuestion && (
        <div className="min-h-screen flex flex-col bg-slate-50">
          {/* Exam Top Bar */}
          <header className="bg-blue-900 text-white sticky top-0 z-30 shadow-md">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm">
                  {activeSubtesIdx + 1}/{SUBTES_CONFIG.length}
                </div>
                <div>
                  <div className="text-xs text-blue-200 font-medium">
                    Subtes {activeSubtesIdx + 1} dari {SUBTES_CONFIG.length} • Blocking Time Aktif
                  </div>
                  <div className="text-sm sm:text-base font-bold">{currentSubtes.nama} ({currentSubtes.id})</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Mode Demo: 5 Detik */}
                <button
                  type="button"
                  onClick={() => {
                    setTimeLeft(5);
                    setDemoNotice(true);
                    showToast("Mode Demo aktif: Timer subtes disetel ke 5 detik!");
                  }}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-900 flex items-center gap-1 transition shadow-sm"
                  title="Percepat timer subtes saat ini menjadi 5 detik untuk testing"
                >
                  <Zap className="w-3.5 h-3.5" /> Mode Demo: 5 Detik
                </button>

                {/* Countdown Timer */}
                <div
                  className={`px-3.5 py-1.5 rounded-xl font-mono text-sm sm:text-base font-extrabold flex items-center gap-2 border ${
                    timeLeft <= 60
                      ? "bg-red-600 border-red-400 text-white animate-pulse"
                      : "bg-blue-800 border-blue-700 text-white"
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{formatTimer(timeLeft)}</span>
                </div>
              </div>
            </div>
          </header>

          {/* Main Exam Content */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left / Question Area */}
            <div className="lg:col-span-9 space-y-5">
              {/* Subtest Progress Bar */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-blue-900">
                <span className="font-semibold flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-blue-600" />
                  Subtes terkunci hingga waktu habis ({demoNotice ? "Mode Demo" : "Blocking Time UTBK"}).
                </span>
                <span className="font-semibold">
                  Soal {activeQuestionIdx + 1} dari {currentQuestions.length}
                </span>
              </div>

              <div
                className={`grid gap-6 ${
                  currentQuestion.bacaan || currentQuestion.bacaanTable ? "grid-cols-1 xl:grid-cols-2" : "grid-cols-1"
                }`}
              >
                {/* Passage Column (if present) */}
                {(currentQuestion.bacaan || currentQuestion.bacaanTable) && (
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 xl:max-h-[72vh] xl:overflow-y-auto">
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3 flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" /> Teks Bacaan
                    </div>
                    {currentQuestion.bacaan && (
                      <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                        {currentQuestion.bacaan}
                      </div>
                    )}
                    {currentQuestion.bacaanTable && (
                      <div className="overflow-x-auto mt-2">
                        <table className="w-full text-xs border-collapse border border-slate-200">
                          <thead>
                            <tr className="bg-blue-900 text-white">
                              {currentQuestion.bacaanTable.headers.map((h) => (
                                <th key={h} className="p-2.5 text-left border border-blue-800">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {currentQuestion.bacaanTable.rows.map((row, rIdx) => (
                              <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="p-2.5 border border-slate-200 align-top whitespace-pre-line text-slate-700">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                )}

                {/* Question & Options Column */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-lg bg-blue-900 text-white text-xs font-bold">
                        Soal No. {currentQuestion.nomor}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setRaguRagu((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }))
                        }
                        className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition ${
                          raguRagu[currentQuestion.id]
                            ? "bg-amber-100 border-amber-400 text-amber-800"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <Flag className="w-3.5 h-3.5" />
                        {raguRagu[currentQuestion.id] ? "Ditandai Ragu-ragu" : "Ragu-ragu"}
                      </button>
                    </div>

                    <div className="text-sm sm:text-base text-slate-800 leading-relaxed whitespace-pre-line font-medium">
                      {currentQuestion.pertanyaan}
                    </div>

                    {/* Inline SVG Diagram */}
                    <DiagramViewer svgType={currentQuestion.svgType} />

                    {/* Question Data Table */}
                    {currentQuestion.tableData && (
                      <div className="my-4 overflow-x-auto">
                        <table className="w-full max-w-md mx-auto text-sm border-collapse border border-slate-300">
                          <thead>
                            <tr className="bg-blue-900 text-white">
                              {currentQuestion.tableData.headers.map((h) => (
                                <th key={h} className="p-2.5 text-center border border-blue-800 font-semibold">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {currentQuestion.tableData.rows.map((row, idx) => (
                              <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="p-2.5 text-center border border-slate-300 font-medium text-slate-800">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Input Type: Isian Singkat */}
                    {currentQuestion.type === "isian" && (
                      <div className="mt-5">
                        <label className="block text-xs font-bold text-slate-600 mb-1.5">Jawaban Isian Singkat (Angka):</label>
                        <input
                          type="text"
                          value={answers[currentQuestion.id] || ""}
                          onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                          placeholder="Ketik jawaban angka Anda..."
                          className="w-full max-w-xs px-4 py-2.5 rounded-xl border-2 border-blue-200 focus:border-blue-600 focus:outline-none text-base font-bold text-blue-900"
                        />
                      </div>
                    )}

                    {/* Input Type: Table Boolean (Ya / Tidak) */}
                    {currentQuestion.type === "table_boolean" && (
                      <div className="mt-5 overflow-x-auto">
                        <table className="w-full text-sm border-collapse border border-slate-200 rounded-xl overflow-hidden">
                          <thead>
                            <tr className="bg-blue-900 text-white">
                              <th className="p-3 text-left border border-blue-800">Pernyataan</th>
                              <th className="p-3 text-center border border-blue-800 w-20">Ya</th>
                              <th className="p-3 text-center border border-blue-800 w-20">Tidak</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentQuestion.pernyataanTabel.map((stmt, idx) => {
                              const currentArr = Array.isArray(answers[currentQuestion.id])
                                ? answers[currentQuestion.id]
                                : ["", "", ""];
                              return (
                                <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                                  <td className="p-3 border border-slate-200 text-slate-700">{stmt}</td>
                                  {["Ya", "Tidak"].map((val) => (
                                    <td key={val} className="p-3 border border-slate-200 text-center">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          const nextArr = [...currentArr];
                                          nextArr[idx] = val;
                                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: nextArr }));
                                        }}
                                        className={`w-7 h-7 rounded-full border-2 inline-flex items-center justify-center transition ${
                                          currentArr[idx] === val
                                            ? "bg-blue-600 border-blue-600 text-white"
                                            : "border-slate-300 bg-white hover:border-blue-400"
                                        }`}
                                      >
                                        {currentArr[idx] === val && <Check className="w-4 h-4" />}
                                      </button>
                                    </td>
                                  ))}
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Input Type: Standard MCQ A-E */}
                    {!currentQuestion.type && (
                      <div className="mt-5 space-y-2.5">
                        {currentQuestion.opsi.map((opt, idx) => {
                          const letter = String.fromCharCode(65 + idx);
                          const selected = answers[currentQuestion.id] === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }))}
                              className={`w-full text-left p-3.5 rounded-xl border transition flex items-start gap-3 ${
                                selected
                                  ? "bg-blue-50 border-blue-600 ring-1 ring-blue-600"
                                  : "bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50"
                              }`}
                            >
                              <span
                                className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                  selected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700"
                                }`}
                              >
                                {letter}
                              </span>
                              <span className="text-sm text-slate-800 leading-relaxed pt-0.5">{opt}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Bottom Question Navigation */}
                  <div className="mt-7 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={activeQuestionIdx === 0}
                      onClick={() => setActiveQuestionIdx((i) => Math.max(0, i - 1))}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition ${
                        activeQuestionIdx === 0
                          ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                          : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                      }`}
                    >
                      <ChevronLeft className="w-4 h-4" /> Soal Sebelumnya
                    </button>

                    <div className="flex items-center gap-2">
                      {activeQuestionIdx < currentQuestions.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setActiveQuestionIdx((i) => i + 1)}
                          className="px-5 py-2 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1.5 transition"
                        >
                          Soal Berikutnya <ChevronRight className="w-4 h-4" />
                        </button>
                      )}

                      {/* STRICT BLOCKING TIME LOCKED BUTTON */}
                      <button
                        type="button"
                        disabled={timeLeft > 0}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-200 text-slate-500 cursor-not-allowed flex items-center gap-1.5"
                        title="Terkunci oleh sistem Blocking Time UTBK hingga timer subtes mencapai 00:00"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        {activeSubtesIdx < SUBTES_CONFIG.length - 1 ? "Lanjut Subtes" : "Selesai Ujian"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar: Question Grid within Active Subtes */}
            <aside className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sticky top-20">
              <h3 className="text-sm font-bold text-blue-900 mb-1">Navigasi Nomor Soal</h3>
              <p className="text-xs text-slate-500 mb-4">{currentSubtes.nama}</p>

              <div className="grid grid-cols-5 gap-2 mb-5">
                {currentQuestions.map((q, idx) => {
                  const ans = answers[q.id];
                  const isAnswered =
                    ans !== undefined &&
                    ans !== "" &&
                    (!Array.isArray(ans) || ans.every((v) => v !== ""));
                  const isRagu = raguRagu[q.id];
                  const isCurrent = idx === activeQuestionIdx;

                  let style = "bg-slate-100 text-slate-700 border-slate-200";
                  if (isRagu) style = "bg-amber-400 text-slate-900 border-amber-500";
                  else if (isAnswered) style = "bg-blue-600 text-white border-blue-600";

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setActiveQuestionIdx(idx)}
                      className={`h-9 rounded-lg text-xs font-bold border transition ${style} ${
                        isCurrent ? "ring-2 ring-blue-900 ring-offset-1" : ""
                      }`}
                    >
                      {q.nomor}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5 text-[11px] text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-blue-600 inline-block" /> Sudah Dijawab
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-amber-400 inline-block" /> Ragu-ragu
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded bg-slate-100 border border-slate-300 inline-block" /> Belum Dijawab
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100">
                <div className="text-[11px] font-bold text-slate-500 uppercase mb-2">Alur Subtes UTBK</div>
                <div className="space-y-1.5">
                  {SUBTES_CONFIG.map((s, idx) => (
                    <div
                      key={s.id}
                      className={`text-xs px-2.5 py-1.5 rounded-lg flex items-center justify-between ${
                        idx === activeSubtesIdx
                          ? "bg-blue-900 text-white font-bold"
                          : idx < activeSubtesIdx
                          ? "bg-emerald-50 text-emerald-700 font-medium"
                          : "bg-slate-50 text-slate-400"
                      }`}
                    >
                      <span className="truncate">{idx + 1}. {s.id}</span>
                      {idx < activeSubtesIdx ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : idx > activeSubtesIdx ? (
                        <Lock className="w-3 h-3 shrink-0" />
                      ) : (
                        <span className="text-[10px] bg-blue-600 px-1.5 py-0.5 rounded">Aktif</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </main>
        </div>
      )}

      {/* ==================== 4. HALAMAN HASIL & PEMBAHASAN ==================== */}
      {page === "result" && resultsSummary && (
        <main className="max-w-6xl mx-auto px-4 py-8 sm:py-10 space-y-8">
          {/* Top Score Overview Card */}
          <section className="bg-gradient-to-br from-blue-900 to-blue-800 text-white rounded-2xl shadow-md p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white">
                  <Award className="w-3.5 h-3.5" /> Hasil Try Out UTBK-SNBT
                </span>
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                  {resultsSummary.skorTotal}
                  <span className="text-lg font-medium text-blue-200 ml-1">/ 1000</span>
                </div>
                <p className="text-sm text-blue-100">
                  Target Skor Anda: <strong className="text-white">{profile.targetSkor}</strong> •{" "}
                  {resultsSummary.skorTotal >= profile.targetSkor ? (
                    <span className="text-emerald-300 font-bold">Melampaui Target!</span>
                  ) : (
                    <span className="text-amber-300 font-bold">
                      Butuh +{profile.targetSkor - resultsSummary.skorTotal} poin lagi
                    </span>
                  )}
                </p>
                <div className="text-xs text-blue-200 pt-1">
                  Pilihan: {profile.jurusanImpian} — {profile.kampusImpian}
                </div>
              </div>

              <div className="md:col-span-7 grid grid-cols-3 gap-3">
                <div className="bg-blue-950/50 border border-blue-700/60 rounded-xl p-4 text-center">
                  <div className="text-2xl font-extrabold text-emerald-400">{resultsSummary.totalBenar}</div>
                  <div className="text-xs text-blue-200 mt-1">Benar</div>
                </div>
                <div className="bg-blue-950/50 border border-blue-700/60 rounded-xl p-4 text-center">
                  <div className="text-2xl font-extrabold text-rose-400">{resultsSummary.totalSalah}</div>
                  <div className="text-xs text-blue-200 mt-1">Salah</div>
                </div>
                <div className="bg-blue-950/50 border border-blue-700/60 rounded-xl p-4 text-center">
                  <div className="text-2xl font-extrabold text-slate-300">{resultsSummary.totalKosong}</div>
                  <div className="text-xs text-blue-200 mt-1">Kosong</div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-blue-700/60 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-blue-200">
                Program aktif:{" "}
                <strong className="text-white">
                  {selectedProgram === "berbayar" ? "Premium (Unlimited)" : `Gratis (Sisa ${Math.max(0, 3 - attemptsUsed)}/3x)`}
                </strong>
              </div>
              <button
                type="button"
                onClick={() => setPage("program")}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-blue-900 hover:bg-blue-50 flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Kembali ke Pilihan Program / Ulangi
              </button>
            </div>
          </section>

          {/* Breakdown Per Subtes */}
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-600" /> Rincian Skor Per Subtes (Skala 100–1000)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {resultsSummary.perSubtes.map((s) => (
                <div key={s.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">{s.id}</span>
                    <span className="text-lg font-extrabold text-blue-900">{s.skor}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-700 truncate mb-2" title={s.nama}>{s.nama}</div>
                  <div className="text-[11px] text-slate-500 flex justify-between">
                    <span className="text-emerald-600 font-semibold">B: {s.benar}</span>
                    <span className="text-rose-600 font-semibold">S: {s.salah}</span>
                    <span>K: {s.kosong}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Review Jawaban & Pembahasan */}
          <section className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-blue-900 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-blue-600" /> Pembahasan &amp; Review Jawaban
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Menampilkan {filteredReviewQuestions.length} soal</p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <select
                  value={reviewSubtes}
                  onChange={(e) => setReviewSubtes(e.target.value)}
                  className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-700"
                >
                  <option value="ALL">Semua Subtes ({BANK_SOAL.length})</option>
                  {SUBTES_CONFIG.map((s) => (
                    <option key={s.id} value={s.id}>{s.nama} ({s.id})</option>
                  ))}
                </select>
                <select
                  value={reviewStatus}
                  onChange={(e) => setReviewStatus(e.target.value)}
                  className="px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 bg-slate-50 text-slate-700"
                >
                  <option value="ALL">Semua Status</option>
                  <option value="BENAR">Benar</option>
                  <option value="SALAH">Salah</option>
                  <option value="KOSONG">Kosong</option>
                </select>
              </div>
            </div>

            {filteredReviewQuestions.map((q) => {
              const userAns = answers[q.id];
              const status = isQuestionCorrect(q, userAns);
              return (
                <div key={q.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-900 text-white text-xs font-bold">
                        {q.subtes} • No. {q.nomor}
                      </span>
                      {status === true && (
                        <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold">Benar</span>
                      )}
                      {status === false && (
                        <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 text-xs font-bold">Salah</span>
                      )}
                      {status === null && (
                        <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-xs font-bold">Tidak Dijawab</span>
                      )}
                    </div>
                  </div>

                  {q.bacaan && (
                    <details className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-600">
                      <summary className="font-bold text-blue-800 cursor-pointer">Lihat Teks Bacaan</summary>
                      <div className="mt-2 whitespace-pre-line leading-relaxed">{q.bacaan}</div>
                    </details>
                  )}

                  <div className="text-sm font-medium text-slate-800 whitespace-pre-line leading-relaxed">
                    {q.pertanyaan}
                  </div>

                  <DiagramViewer svgType={q.svgType} />

                  {q.tableData && (
                    <div className="overflow-x-auto">
                      <table className="w-full max-w-md text-xs border-collapse border border-slate-300">
                        <thead>
                          <tr className="bg-slate-100">
                            {q.tableData.headers.map((h) => (
                              <th key={h} className="p-2 border border-slate-300">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {q.tableData.rows.map((r, i) => (
                            <tr key={i}>
                              {r.map((c, j) => (
                                <td key={j} className="p-2 text-center border border-slate-300">{c}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Options / Key Summary */}
                  {!q.type && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {q.opsi.map((opt, idx) => {
                        const letter = String.fromCharCode(65 + idx);
                        const isKey = idx === q.kunci;
                        const isUser = idx === userAns;
                        return (
                          <div
                            key={idx}
                            className={`p-2.5 rounded-lg border flex items-start gap-2 ${
                              isKey
                                ? "bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold"
                                : isUser && !isKey
                                ? "bg-rose-50 border-rose-400 text-rose-900"
                                : "bg-slate-50 border-slate-200 text-slate-600"
                            }`}
                          >
                            <span className="font-bold">{letter}.</span>
                            <span>{opt}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {q.type === "isian" && (
                    <div className="text-xs flex gap-4">
                      <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700">
                        Jawaban Anda: <strong>{userAns || "-"}</strong>
                      </span>
                      <span className="px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800">
                        Kunci Jawaban: <strong>{q.kunciIsian}</strong>
                      </span>
                    </div>
                  )}

                  {q.type === "table_boolean" && (
                    <div className="text-xs space-y-1">
                      {q.pernyataanTabel.map((stmt, idx) => (
                        <div key={idx} className="p-2 rounded bg-slate-50 border border-slate-200 flex justify-between gap-2">
                          <span>{stmt}</span>
                          <span className="font-bold text-emerald-700 shrink-0">Kunci: {q.kunciTabel[idx]}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-950 leading-relaxed">
                    <span className="font-bold text-blue-800">Pembahasan: </span>
                    {q.pembahasan}
                  </div>
                </div>
              );
            })}
          </section>
        </main>
      )}
    </div>
  );
}