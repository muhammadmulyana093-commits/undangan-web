/**
 * File Konfigurasi Data Terpusat — Undangan Walimatul Khitan Digital
 * Ubah nilai di bawah ini untuk menyesuaikan dengan acara keluarga Anda.
 */

export const undanganData = {
  // Identitas Utama Acara
  judulAcara: 'Walimatul Khitan',
  coverGambar: '/src/assets/images/og_walimatul_banner_1796966731470.jpg',

  // Profil Anak yang Dikhitan
  anak: {
    namaLengkap: 'Rizki Maulana Sofyan',
    namaPanggilan: 'Rizki',
    anakKe: 'Anak ke-2 Bapak Sopan & Ibu Dede (Derisha)',
    fotoProfil: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.25.57_ea49718b.jpeg',
  },

  // Data Kedua Orang Tua
  orangTua: {
    ayah: 'Bapak Sopan',
    ibu: 'Ibu Dede (Derisha)',
  },

  // Teks Salam, Hadis Fitrah Khitan, dan Permohonan Doa
  salam: {
    bismillahArab: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    pembukaArab: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ',
    pembukaSalam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    pengantar:
      'Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta’ala, kami bermaksud menyelenggarakan syukuran khitanan putra tercinta kami:',
    hadis: {
      pengantar:
        "Diriwayatkan dari Abu Hurairah radhiyallahu 'anhu dalam Shahih al-Bukhari dan Shahih Muslim:",
      arab: 'خَمْسٌ مِنَ الْفِطْرَةِ: الْخِتَانُ، وَالِاسْتِحْدَادُ، وَقَصُّ الشَّارِبِ، وَتَقْلِيمُ الْأَظْفَارِ، وَنَتْفُ الْإِبِطِ',
      teks: 'Artinya: "Lima perkara yang termasuk fitrah: berkhitan, mencukur bulu kemaluan (al-istihdad), memotong kumis, memotong kuku, dan mencabut bulu ketiak."',
      riwayat: 'HR. Bukhari dan Muslim',
    },
    doaRestu:
      'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu agar ananda Rizki Maulana Sofyan tumbuh menjadi anak yang sholeh, sehat walafiat, berbakti kepada kedua orang tua, serta bermanfaat bagi agama, nusa, dan bangsa.',
    penutupSalam: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  },

  // Detail Jadwal, Lokasi & Google Calendar
  acara: {
    // Format ISO 8601 untuk Countdown Real-time: 20 Desember 2026 pukul 09:00 WIB
    targetIso: '2026-12-20T09:00:00+07:00',
    hariTanggal: 'Minggu, 20 Desember 2026',
    tanggalHijriah: '10 Rajab 1448 H',
    waktuAcara: 'Pukul 09:00 S/D selesai',
    sesi: [
      {
        id: 'walimatul-khitan',
        nama: 'Tasyakuran & Walimatul Khitan',
        waktu: 'Pukul 09:00 S/D selesai',
        keterangan:
          'Pembacaan doa syukuran khitanan, ramah tamah, dan silaturahmi bersama keluarga serta tamu undangan.',
      },
    ],
    namaTempat: 'Bertempat di',
    alamatLengkap: 'Jl. Rawa Elok No. 10A Balekambang, Jakarta Timur',
    catatanDresscode: 'Busana Muslim / Batik Rapi',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Jl.+Rawa+Elok+No.+10A+Balekambang,+Jakarta+Timur',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Jl.+Rawa+Elok+No.+10A+Balekambang,+Jakarta+Timur&output=embed',
    kalender: {
      judul: 'Walimatul Khitan Rizki Maulana Sofyan',
      mulaiUtc: '20261220T020000Z', // 09:00 WIB (UTC+7)
      selesaiUtc: '20261220T070000Z', // 14:00 WIB (UTC+7)
      deskripsi:
        'Undangan Walimatul Khitan Rizki Maulana Sofyan, anak ke-2 Bapak Sopan & Ibu Dede (Derisha).',
      lokasi: 'Jl. Rawa Elok No. 10A Balekambang, Jakarta Timur',
    },
  },

  // Galeri Momen Ananda
  galeri: [
    {
      id: 'galeri-1',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.25.57_ea49718b.jpeg',
      alt: 'Potret Rizki Maulana Sofyan mengenakan baju koko dan peci',
      caption: 'Rizki Maulana Sofyan',
    },
    {
      id: 'galeri-2',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.42.54_a7d08b45.jpeg',
      alt: 'Rizki mengenakan baju koko gamis bernuansa krem kecokelatan',
      caption: 'Rapi dalam Busana Muslim',
    },
    {
      id: 'galeri-3',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.42.54__2__fa954900.jpeg',
      alt: 'Momen jalan-jalan Rizki di Monumen Nasional Jakarta',
      caption: 'Momen Ceria di Monas',
    },
    {
      id: 'galeri-4',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.42.54__1__64d335a2.jpeg',
      alt: 'Rizki melambaikan tangan dengan ceria di lapangan olahraga',
      caption: 'Keceriaan di Lapangan',
    },
    {
      id: 'galeri-5',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.42.53_4aa8b738.jpeg',
      alt: 'Kenangan masa balita Rizki mengenakan kaus kuning',
      caption: 'Kenangan Masa Kecil',
    },
    {
      id: 'galeri-6',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_13.42.53__1__411b6012.jpeg',
      alt: 'Potret menggemaskan Rizki saat masih balita',
      caption: 'Tumbuh Sehat & Ceria',
    },
    {
      id: 'galeri-7',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_14.05.13__1__68a47f20.jpeg',
      alt: 'Foto kebersamaan keluarga Bapak Sopan, Ibu Dede, Rizki, dan Kakak',
      caption: 'Kebersamaan Keluarga Tercinta',
      objectPosition: 'object-center',
    },
    {
      id: 'galeri-8',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_14.05.14__1__bfd361c2.jpeg',
      alt: 'Momen hangat Rizki bersama Ibu di rumah',
      caption: 'Momen Hangat Bersama Ibu',
    },
    {
      id: 'galeri-9',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_14.05.14_918aec54.jpeg',
      alt: 'Rizki berseragam SD berfoto bersama Kakak',
      caption: 'Bersama Kakak Tersayang',
    },
    {
      id: 'galeri-10',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_14.05.12_1b0d3112.jpeg',
      alt: 'Swafoto ceria Rizki bersama Ayah',
      caption: 'Senyum Ceria Bersama Ayah',
    },
    {
      id: 'galeri-11',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-11_at_14.05.13_8d834cfe.jpeg',
      alt: 'Momen istirahat Rizki ditemani keluarga',
      caption: 'Selalu dalam Kasih Sayang Keluarga',
    },
  ],

  // Audio Backsound Musik Latar
  audio: {
    judul: 'Manuk Dadali — Happy Ukulele Instrumental',
    url: '/assets/aistudio/pocketbeats-manuk-dadali-happy-ukulele-music-338849_1d3cde02.mp3',
  },

  // Template Pesan Undangan WhatsApp untuk Mode Generator Tuan Rumah
  templatePesanWa: ({ namaTamu, linkUndangan }) =>
    `Assalamu'alaikum Wr. Wb.\n\nKepada Yth. *${namaTamu}*,\n\nTanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara syukuran *Walimatul Khitan* putra tercinta kami:\n\n*Rizki Maulana Sofyan*\nAnak ke-2 Bapak Sopan & Ibu Dede (Derisha)\n\n📅 Minggu, 20 Desember 2026\n🕘 Pukul 09:00 S/D selesai\n📍 Jl. Rawa Elok No. 10A Balekambang, Jakarta Timur\n\nInformasi lengkap acara & peta lokasi dapat diakses melalui tautan berikut:\n${linkUndangan}\n\nMerupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Terima kasih.\n\nWassalamu'alaikum Wr. Wb.`,
};

/**
 * Menghasilkan URL template Google Calendar secara otomatis dari data acara.
 */
export function buildGoogleCalendarUrl() {
  const { kalender } = undanganData.acara;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: kalender.judul,
    dates: `${kalender.mulaiUtc}/${kalender.selesaiUtc}`,
    details: kalender.deskripsi,
    location: kalender.lokasi,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
