import { cloneDefaultProgramFormConfig } from "../domain/program-form-config";
import type { Program, ProgramInput } from "../domain/programs";
type SeedProgram = Pick<
  ProgramInput,
  "title" | "body" | "icon" | "status" | "executionDate"
> &
  Partial<ProgramInput> & {
    image: string | null;
    date?: string;
    statusText: string;
    extraDetails?: {
      speakers?: string[];
      benefits?: string[];
      price?: string;
      contactPerson?: string;
    };
  };
const periods: { key: string; label: string; programs: SeedProgram[] }[] = [
  {
    key: "2025-2026",
    label: "2025/2026",
    programs: [
      {
        icon: "microphone",
        title: "Seminar Akademik Teknologi Informasi 2026",
        body: "Seminar tentang pengaruh UI/UX terhadap psikologi pengguna dan kenyamanan dalam pengalaman digital.",
        fullDescription:
          "Seminar akademik bertema “Pengaruh UI/UX terhadap Psikologi Pengguna dalam Menciptakan Kenyamanan dan Pengalaman Digital”. Pendaftaran saat itu dilakukan secara daring melalui PPA Admission Undiknas.",
        image: "/proker/seminar-2026.jpeg",
        executionDate: "12 Maret 2026",
        time: "Selesai Dilaksanakan",
        location: "Auditorium Dwi Tunggal Undiknas",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        extraDetails: {
          speakers: [
            "Ir. Ida Bagus Ary Indra Iswara, S.Kom., M.Kom. (Narasumber)",
            "Ir. Anak Agung Adi Wiryya Putra, A.Md., S.Pd., M.Pd. (Narasumber)",
            "Yadhurani Dewi Amritha, S.Si., M.Sc. (Moderator)",
          ],
          benefits: ["Sertifikat elektronik", "Pengetahuan", "Pengalaman"],
        },
      },
      {
        icon: "code",
        title: "Workshop Web Development",
        body: "Pelatihan intensif 16x pertemuan fundamental website: HTML, CSS, JS, PHP, & Git.",
        fullDescription:
          "Workshop intensif yang diselenggarakan oleh HIMA TI Undiknas untuk mempelajari dasar-dasar pengembangan website dari awal. Mencakup pengenalan konsep web, pembuatan struktur HTML, styling modern CSS, interaktivitas JavaScript, backend dasar PHP, hingga kolaborasi dan version control menggunakan Git & GitHub.",
        image: "/proker/workshop-webdev.jpg",
        date: "17 April - 22 July 2026",
        executionDate: "17 April - 22 July 2026",
        time: "Selesai Dilaksanakan",
        location: "Laboratorium Govinda RnD Undiknas",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        extraDetails: {
          price: "Gratis (FREE)",
          benefits: ["Knowledge", "Modul Pembelajaran", "Pacar Bisa Ngoding"],
          contactPerson: "Santika (085171702787) / Dedy (081337771929)",
        },
      },
      {
        icon: "broadcast",
        title: "Webinar Nasional",
        body: "The Autonomous Era: Bagaimana Integrasi AIoT Menjadikan Perangkat Berpikir dan Bertindak Otomatis.",
        fullDescription:
          "Webinar Nasional bertajuk 'THE AUTONOMOUS ERA: Bagaimana Integrasi AIoT Menjadikan Perangkat Berpikir dan Bertindak secara Otomatis'. Menghadirkan pembicara ahli untuk mengupas tuntas penerapan nyata kecerdasan buatan dan IoT di industri modern.",
        image: "/proker/webinar-nasional.jpg",
        date: "03 Oktober 2026",
        executionDate: "03 Oktober 2026",
        time: "09:30 WITA",
        location: "Daring via Zoom Meeting",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        gformLink:
          "https://docs.google.com/forms/d/e/1FAIpQLSe07p0vZgjx1W1NzMpBUGsXfh6TuUE9s6SCmb8aLVM-F8QZnw/viewform",
        extraDetails: {
          speakers: [
            "I Putu Arich Arthawan S.Kom, M.T. (Narasumber 1)",
            "Ni Luh Putu Ika Candrawengi S.Stat., M.Stat. (Narasumber 2)",
            "Ewaldo Zenobia S.Tr.T. (Narasumber 3)",
            "Ir. I Gusti Ngurah Darma Paramartha S.T., M.T., I.P.M. (Moderator)",
          ],
          price: "Rp 25.000 (Early Bird)",
          benefits: [
            "E-Certificate",
            "Pengalaman & Relasi",
            "Wawasan Praktis AIoT",
            "Poin SKP A",
          ],
          contactPerson: "Dhea (0818-0522-8056) / Indah (0822-1344-4798)",
        },
      },
      {
        icon: "heart",
        title: "Engineering Social Dedication",
        body: "Pengabdian masyarakat di lingkungan sekitar kampus.",
        fullDescription:
          "Bertujuan meningkatkan rasa kepedulian mahasiswa terhadap kehidupan sosial masyarakat, dengan membantu memberikan solusi aplikatif berdasarkan wawasan dan ilmu mahasiswa, sekaligus memperkuat hubungan antara mahasiswa dan masyarakat.",
        image: null,
        executionDate: "28 November 2026",
        time: "Selesai Dilaksanakan",
        location: "Denpasar dan Sekitarnya",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
      },
      {
        icon: "cake",
        title: "IT Versary & Sertijab 2026",
        body: "Perayaan tahunan Program Studi Teknologi Informasi sekaligus serah terima jabatan kepengurusan HIMA TI.",
        fullDescription: [
          "IT Versary & Sertijab 2026 memperingati hari jadi Program Studi Teknologi Informasi Undiknas sekaligus menandai pergantian kepengurusan HIMA TI. Dalam serah terima jabatan, pengurus periode berjalan menyerahkan tanggung jawab organisasi kepada pengurus berikutnya untuk melanjutkan program kerja dan kegiatan kemahasiswaan.",
          "Tema “Menyatukan Generasi dan Menguatkan Harmoni dalam Lingkungan Teknologi Informasi” mencerminkan tujuan pertemuan ini. Perayaan menjadi kesempatan bagi mahasiswa lintas angkatan untuk saling mengenal dan mempererat hubungan dengan kepengurusan HIMA TI.",
          "Kegiatan berlangsung pada Jumat, 4 Desember 2026, mulai pukul 13.00 WITA di Villa Long Lane Homestay Ubud. Pendaftaran gratis dengan jumlah tempat terbatas melalui formulir Program Kerja di situs HIMA TI.",
        ].join("\n\n"),
        image: "/proker/it-versary-sertijab-2026.jpeg",
        executionDate: "4 Desember 2026",
        time: "13.00 WITA sampai selesai",
        location: "Villa Long Lane Homestay Ubud",
        status: "open",
        statusText: "Pendaftaran Dibuka",
        registrationMode: "internal",
        registrationGroupLink: "",
        registrationMaxQuota: null,
        extraDetails: { price: "Gratis" },
      },
    ],
  },
  {
    key: "2024-2025",
    label: "2024/2025",
    programs: [
      {
        icon: "cake",
        title: "IT Versary & Sertijab 2025",
        body: "Perayaan hari jadi ke-8 Program Studi Teknologi Informasi dan serah terima jabatan HIMA TI.",
        fullDescription:
          "Mahasiswa Teknologi Informasi diundang untuk merayakan hari jadi ke-8 program studi sekaligus mengikuti serah terima jabatan kepengurusan HIMA TI. Pendaftaran saat itu ditutup pada 19 Februari 2025.",
        image: "/proker/it-versary-sertijab-2025.jpeg",
        executionDate: "22 Februari 2025",
        time: "Selesai Dilaksanakan",
        location: "Jyooty Villa, Nusa Dua",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        extraDetails: {
          price: "Rp 40.000",
          benefits: ["SKP D", "Relasi", "Konsumsi"],
          contactPerson: "Ria (0819-1342-0340)",
        },
      },
      {
        icon: "microphone",
        title: "Seminar Akademik Teknologi Informasi 2025",
        body: "Seminar tentang potensi, tantangan, dan peluang blockchain di Indonesia.",
        fullDescription:
          "Seminar akademik bertema “Membuka Potensi Blockchain: Tantangan dan Peluangnya di Indonesia”. Pendaftaran saat itu dilakukan secara daring melalui menu PPA Admission Undiknas.",
        image: "/proker/seminar-2025.jpeg",
        executionDate: "15 Mei 2025",
        time: "Selesai Dilaksanakan",
        location: "Auditorium Dwi Tunggal Undiknas",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        extraDetails: {
          speakers: [
            "Ir. Gede Humaswara Prathama, S.T., M.T. (Narasumber)",
            "I Gede Putu Rahman Desyanta, S.Si., S.Kom., M.M. (Narasumber)",
            "Ni Luh Putu Ika Candrawengi, S.Stat., M.Stat. (Moderator)",
          ],
          benefits: ["Sertifikat elektronik", "Pengetahuan", "Pengalaman", "Kudapan"],
        },
      },
      {
        icon: "heart",
        title: "Kerja Sosial Teknologi Informasi 2025",
        body: "Edukasi literasi digital dan keamanan siber di SMA Negeri 2 Denpasar.",
        fullDescription:
          "Kerja sosial bertema “Cerdas Digital, Aman Berinternet: Membangun Generasi Melek Keamanan Siber”. Pendaftaran berlangsung pada 29 Juli hingga 10 Agustus 2025.",
        image: "/proker/kersos-2025.jpeg",
        executionDate: "15 Agustus 2025",
        time: "Selesai Dilaksanakan",
        location: "SMA Negeri 2 Denpasar",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        extraDetails: {
          price: "Rp 50.000",
          benefits: ["Pengetahuan", "Relasi", "Konsumsi", "Pengakuan kerja sosial"],
          contactPerson: "Dedy (0813-3777-1929) / Ria (0819-1342-0340)",
        },
      },
      {
        icon: "code",
        title: "IT Bootcamp 2025",
        body: "Pelatihan pembuatan website untuk mahasiswa Undiknas, dengan materi UI/UX, teknologi, dan bisnis.",
        fullDescription:
          "IT Bootcamp mengusung tema “Igniting Ideas, Building the Future” dan terbuka untuk semua mahasiswa Undiknas. Pendaftaran berlangsung 20–31 Oktober 2025, dilanjutkan technical meeting pada 31 Oktober dan workshop pada 1 November.",
        image: "/proker/it-bootcamp-2025.jpeg",
        executionDate: "7–9 November 2025",
        time: "Selesai Dilaksanakan",
        location: "Agro Puncak Lestari, Bedugul",
        status: "closed",
        statusText: "Pendaftaran Ditutup",
        extraDetails: {
          speakers: [
            "Anak Agung Adi Wiryya Putra, A.Md., S.Pd., M.Pd. (UI/UX)",
            "Kadek Bondan Noviada, S.Pd. (Teknologi)",
            "Ni Luh Putu Ika Candrawengi, S.Stat., M.Stat. (Bisnis)",
          ],
          price: "Rp 300.000",
          benefits: [
            "SKP A dan C",
            "E-modul bootcamp",
            "Sertifikat bootcamp",
            "Pengetahuan dan relasi",
            "Keterampilan membuat website",
            "Konsumsi",
            "Transportasi",
          ],
          contactPerson: "Dina (0878-5547-0478) / Nayge (0813-3802-1312)",
        },
      },
    ],
  },
];
export const initialPrograms: Program[] = periods.flatMap((period) =>
  period.programs.map((program, index) => ({
    id: `program-${period.key}-${index}`,
    period: period.label,
    title: program.title,
    body: program.body,
    fullDescription: program.fullDescription || "",
    icon: program.icon,
    status: program.status,
    executionDate: program.executionDate,
    time: program.time || "",
    location: program.location || "",
    gformLink: program.gformLink || "",
    registrationMode: program.registrationMode || "external",
    registrationGroupLink: program.registrationGroupLink || "",
    registrationMaxQuota: program.registrationMaxQuota ?? null,
    registrationFormConfig:
      program.registrationFormConfig ?? cloneDefaultProgramFormConfig(),
    speakers: program.extraDetails?.speakers || [],
    benefits: program.extraDetails?.benefits || [],
    price: program.extraDetails?.price || "",
    contactPerson: program.extraDetails?.contactPerson || "",
    imagePath: program.image,
    imageUrl: program.image,
    sortOrder: index,
    isPublished: true,
  })),
);
