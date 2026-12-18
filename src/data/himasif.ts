export const organization = {
  name: "Himpunan Mahasiswa Sistem Informasi",
  shortName: "HIMASIF",
  university: "Universitas Bengkulu",
  faculty: "Fakultas Teknik",
  program: "Program Studi Sistem Informasi",
  location: "Bengkulu, Indonesia",
  foundedOn: "2018-04-24",
  motto: "Mengabdi pada negeri, kembangkan teknologi",
  description:
    "HIMASIF adalah ruang bagi mahasiswa Sistem Informasi Universitas Bengkulu untuk mengembangkan potensi, menyampaikan aspirasi, dan berkarya bersama.",
  history:
    "HIMASIF diresmikan pada 24 April 2018 di Universitas Bengkulu. Mahasiswa Sistem Informasi Fakultas Teknik membentuk himpunan ini sebagai wadah untuk belajar, mengembangkan kemampuan, dan menyalurkan aspirasi. Berlandaskan semangat kekeluargaan dan Tri Dharma Perguruan Tinggi, HIMASIF mendorong pengembangan teknologi informasi berbasis bisnis serta pengabdian kepada masyarakat.",
  universityUrl: "https://unib.ac.id/",
  programUrl: "https://siunib.org/",
};

export const logos = [
  { src: "/images/logo/unib.webp", alt: "Universitas Bengkulu", className: "unib" },
  { src: "/images/logo/sistem-informasi.webp", alt: "Program Studi Sistem Informasi", className: "si" },
  { src: "/images/logo/himasif.webp", alt: "HIMASIF", className: "himasif" },
];

export const navigation = [
  { id: "beranda", label: "Beranda" },
  { id: "tentang", label: "Tentang" },
  { id: "visi-misi", label: "Visi dan Misi" },
  { id: "pengurus", label: "Pengurus" },
  { id: "kegiatan", label: "Kegiatan" },
  { id: "aplikasi", label: "Aplikasi" },
  { id: "hubungi", label: "Hubungi Kami" },
];

export const heroPhotos = [
  { src: "/images/hero/kolaborasi.webp", alt: "Tiga anggota HIMASIF duduk bersama dengan laptop", label: "Kolaborasi" },
  { src: "/images/hero/inovasi.webp", alt: "Mahasiswa mengenakan jaket biru bertuliskan HIMASIF", label: "Inovasi" },
  { src: "/images/hero/kontribusi.webp", alt: "Anggota HIMASIF saling merangkul di bawah bendera himpunan", label: "Kontribusi" },
];

export type Statistic = { label: string; value: number; plus?: boolean };

export const statistics: Statistic[] = [
  { label: "Anggota HIMASIF", value: 200, plus: true },
  { label: "Kegiatan per tahun", value: 20, plus: true },
];

export const direction = {
  vision:
    "Menjadikan HIMASIF sebagai organisasi yang kompeten, adaptif, kolaboratif, dan mewadahi pengembangan potensi anggota HIMASIF.",
  mission: [
    "Menumbuhkan rasa kekeluargaan antaranggota HIMASIF.",
    "Menjadi wadah aspirasi bagi anggota HIMASIF.",
    "Menjalin kerja sama dengan pihak internal dan eksternal HIMASIF.",
    "Menyelenggarakan program kerja yang kreatif dan inovatif.",
    "Meningkatkan kualitas HIMASIF di bidang ilmu pengetahuan dan teknologi.",
    "Menyelenggarakan pengabdian kepada masyarakat di bidang sistem informasi.",
  ],
};

export type Member = {
  name: string;
  role: string;
  photo?: string;
  alternatePhoto?: string;
  fullPhoto?: string;
  fullAlternatePhoto?: string;
};

export type DepartmentPhoto = {
  id: string;
  src: string;
  fullSrc?: string | null;
  width: number | null;
  height: number | null;
};

export type Department = {
  slug: string;
  name: string;
  abbreviation?: string;
  description?: string;
  photos: DepartmentPhoto[];
  head?: Member;
};

export type Management = {
  period?: string;
  leadership: Member[];
  departments: Department[];
};

function portraitPair(file: string) {
  return {
    photo: `/images/pengurus/${file}-1.webp`,
    alternatePhoto: `/images/pengurus/${file}-2.webp`,
  };
}

export const managementPeriod = "2025/2026";

export const management: Management = {
  period: managementPeriod,
  leadership: [
    { role: "Ketua Umum", name: "M. Fakhriy Nugraha", ...portraitPair("fakhriy") },
    { role: "Sekretaris Umum", name: "Yusuf Parmadi Wanza", ...portraitPair("yusuf") },
    { role: "Bendahara Umum", name: "M. Farrel Reyza Akbar", ...portraitPair("farrel") },
  ],
  departments: [
    {
      slug: "psdm", name: "Pengembangan Sumber Daya Manusia", abbreviation: "PSDM", head: "Farouq Mazka", portrait: "farouq",
      description: "PSDM memetakan minat dan bakat anggota serta menyediakan ruang untuk mengembangkannya. Divisi ini mewadahi aspirasi akademik dan nonakademik, mempererat hubungan dengan alumni, dan mendorong kegiatan keilmuan di bidang teknologi informasi berbasis bisnis.",
    },
    {
      slug: "kaderisasi", name: "Kaderisasi", head: "Fiqih Restu Hamdani", portrait: "fiqih",
      description: "Kaderisasi mendampingi calon anggota baru dalam mengenal HIMASIF dan belajar berorganisasi. Divisi ini menjaga hubungan antara kader dan pengurus serta melanjutkan pendampingan setelah rangkaian kaderisasi formal selesai.",
    },
    {
      slug: "pengabdian-masyarakat", name: "Pengabdian Masyarakat", head: "Ichsan Anggoro", portrait: "ichsan",
      description: "Divisi Pengabdian Masyarakat membawa pengetahuan sistem informasi ke tengah masyarakat melalui kegiatan sosial dan edukasi teknologi bagi pelajar di Bengkulu. Divisi ini turut mendorong pemanfaatan teknologi yang memperhatikan kebutuhan masyarakat dan lingkungan.",
    },
    {
      slug: "medinfo", name: "Media dan Informasi", abbreviation: "Medinfo", head: "Setiana Nastiti", portrait: "setiana",
      description: "Media dan Informasi mengelola kanal komunikasi HIMASIF dan membuat konten visual, tulisan, serta audio. Divisi ini menyampaikan informasi kegiatan dan program kerja kepada anggota maupun masyarakat.",
    },
    {
      slug: "kesekretariatan", name: "Kesekretariatan", head: "M. Irham Rabbani", portrait: "irham",
      description: "Kesekretariatan mengelola arsip, data organisasi, dan inventaris HIMASIF. Divisi ini membantu setiap bidang menjalankan administrasi, mencatat kegiatan, dan menyalurkan informasi yang dibutuhkan.",
    },
    {
      slug: "kerohanian", name: "Kerohanian", head: "Muhammad Hafidzar", portrait: "hafidzar",
      description: "Kerohanian menyelenggarakan kegiatan untuk mendukung kehidupan spiritual anggota sesuai keyakinan masing-masing. Divisi ini juga menjalin silaturahmi dengan organisasi kerohanian di dalam dan di luar Universitas Bengkulu.",
    },
  ].map(({ head: name, portrait, ...department }) => {
    const head = { name, role: "Kepala Divisi", ...(portrait && portraitPair(portrait)) };
    return { ...department, head, photos: [] };
  }),
};

export type Activity = {
  id: string;
  title: string;
  category: string;
  description: string;
  body?: string;
  image?: string;
  alt?: string;
  date?: string;
  url?: string;
};

export const activities: Activity[] = [
  {
    id: "agatis-2026",
    title: "AGATIS 2026",
    category: "Dies Natalis dan kompetisi",
    description: "HIMASIF merayakan Dies Natalis Sistem Informasi dengan mempertemukan peserta dalam kompetisi akademik dan olahraga.",
    body: "Himpunan Mahasiswa Sistem Informasi Fakultas Teknik Universitas Bengkulu kembali menggelar Anniversary and Gathering of Information System (AGATIS) pada 2026. Rangkaian Dies Natalis ini mempertemukan peserta melalui kompetisi akademik dan nonakademik.\n\nDalam kategori akademik, AGATIS membuka lomba poster, esai, dan rencana bisnis berskala internasional. Peserta juga dapat mengikuti turnamen Mobile Legends dan futsal.\n\nTurnamen futsal berlangsung pada 29–30 Agustus 2026 dan diikuti 16 tim dari berbagai daerah di Provinsi Bengkulu. UKM Bola FMIPA Universitas Bengkulu menempati peringkat ketiga. Universitas Bengkulu mendokumentasikan hasil tersebut dalam kabar prestasi mahasiswanya.",
    url: "https://www.unib.ac.id/mahasiswa-fmipa-unib-torehkan-prestasi-di-tingkat-regional-nasional-dan-internasional/",
  },
  {
    id: "cois-2026",
    title: "COIS 2026",
    category: "Kegiatan HIMASIF",
    description: "COIS 2026 merupakan salah satu kegiatan HIMASIF Universitas Bengkulu.",
  },
];

export const simaksif: {
  name: string;
  description: string;
  url?: string;
  screenshot?: string;
} = {
  name: "SIMAKSIF",
  description: "Aplikasi HIMASIF untuk membantu pengurus mengelola informasi dan data anggota di satu tempat.",
  url: "https://simaksif.siunib.org/",
};

export type ContactChannel = {
  kind: "instagram" | "youtube" | "tiktok" | "email";
  name: string;
  description: string;
  url?: string;
};

export const contacts: ContactChannel[] = [
  {
    kind: "instagram",
    name: "Instagram",
    description: "Kabar terbaru dan dokumentasi kegiatan",
    url: "https://www.instagram.com/himasifunib/",
  },
  {
    kind: "youtube",
    name: "YouTube",
    description: "Video kegiatan mahasiswa sistem informasi",
    url: "https://youtube.com/@himasifunib?si=6LqlHU00Qs_wblNl",
  },
  { kind: "tiktok", name: "TikTok", description: "Video singkat seputar HIMASIF", url: "https://www.tiktok.com/@himasifunib_" },
  { kind: "email", name: "Email", description: "himasifftunib@gmail.com", url: "mailto:himasifftunib@gmail.com" },
];

export const defaultContent = { organization, direction, statistics, management, activities, simaksif, contacts, heroPhotos };

export type PublicContent = typeof defaultContent;

