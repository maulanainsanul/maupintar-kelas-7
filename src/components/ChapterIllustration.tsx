import type { ChapterIllustratedTable } from '../types/exam';

interface ChapterIllustrationProps {
  type: ChapterIllustratedTable['illustrationType'];
}

export function ChapterIllustration({ type }: ChapterIllustrationProps) {
  switch (type) {
    case 'tajwid':
      return (
        <svg
          viewBox="0 0 420 132"
          className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]"
          role="img"
          aria-label="Ilustrasi Perbandingan Alif Lam Syamsiyyah dan Alif Lam Qamariyah"
        >
          {/* Left Block: Syamsiyyah */}
          <rect x="10" y="10" width="194" height="112" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <rect x="20" y="20" width="24" height="24" fill="#ffd84d" />
          <rect x="26" y="26" width="12" height="12" fill="#f97316" />
          <text x="54" y="34" fill="#ffd84d" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            ALIF LAM SYAMSIYYAH
          </text>
          <text x="20" y="60" fill="#f4f1ea" fontSize="10" fontFamily="Inter, sans-serif">
            Lam TIDAK dibaca (lebur)
          </text>
          <text x="20" y="76" fill="#cbd5e1" fontSize="10" fontFamily="Inter, sans-serif">
            Ciri: Ada TASYDID ( ّ )
          </text>
          <rect x="20" y="88" width="174" height="24" fill="#181a1f" stroke="#575e70" strokeWidth="1" />
          <text x="107" y="104" textAnchor="middle" fill="#6ee760" fontSize="11" fontWeight="bold">
            اَلشَّمْسُ  &rarr;  Asy-Syamsu
          </text>

          {/* Right Block: Qamariyah */}
          <rect x="216" y="10" width="194" height="112" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <rect x="226" y="20" width="24" height="24" fill="#3b8526" />
          <rect x="232" y="24" width="12" height="16" fill="#f4f1ea" />
          <rect x="238" y="26" width="8" height="12" fill="#3b8526" />
          <text x="260" y="34" fill="#6ee760" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            ALIF LAM QAMARIYAH
          </text>
          <text x="226" y="60" fill="#f4f1ea" fontSize="10" fontFamily="Inter, sans-serif">
            Lam dibaca JELAS (izhhar)
          </text>
          <text x="226" y="76" fill="#cbd5e1" fontSize="10" fontFamily="Inter, sans-serif">
            Ciri: Ada SUKUN ( ْ ) di Lam
          </text>
          <rect x="226" y="88" width="174" height="24" fill="#181a1f" stroke="#575e70" strokeWidth="1" />
          <text x="313" y="104" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">
            اَلْقَمَرُ  &rarr;  Al-Qamaru
          </text>
        </svg>
      );

    case 'sujud':
      return (
        <svg
          viewBox="0 0 420 132"
          className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]"
          role="img"
          aria-label="Ilustrasi 3 Jenis Sujud dalam Islam: Syukur, Sahwi, dan Tilawah"
        >
          {/* Card 1 */}
          <rect x="10" y="10" width="126" height="112" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <rect x="18" y="18" width="110" height="20" fill="#3b8526" />
          <text x="73" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            SUJUD SYUKUR
          </text>
          <text x="73" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            1x · Luar Salat
          </text>
          <text x="73" y="76" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">
            Saat dapat nikmat
          </text>
          <text x="73" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">
            atau selamat bahaya
          </text>
          <text x="73" y="108" textAnchor="middle" fill="#6ee760" fontSize="9">
            Sunah Muakkad
          </text>

          {/* Card 2 */}
          <rect x="147" y="10" width="126" height="112" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <rect x="155" y="18" width="110" height="20" fill="#c99a14" />
          <text x="210" y="32" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            SUJUD SAHWI
          </text>
          <text x="210" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            2x · Akhir Salat
          </text>
          <text x="210" y="76" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">
            Ragu, kurang, atau
          </text>
          <text x="210" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">
            kelebihan rakaat
          </text>
          <text x="210" y="108" textAnchor="middle" fill="#ffd84d" fontSize="9">
            Subhana man la yanamu
          </text>

          {/* Card 3 */}
          <rect x="284" y="10" width="126" height="112" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <rect x="292" y="18" width="110" height="20" fill="#2563eb" />
          <text x="347" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            SUJUD TILAWAH
          </text>
          <text x="347" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            1x · Dalam/Luar
          </text>
          <text x="347" y="76" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">
            Baca atau dengar
          </text>
          <text x="347" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">
            15 Ayat Sajdah (۩)
          </text>
          <text x="347" y="108" textAnchor="middle" fill="#93c5fd" fontSize="9">
            Sajada wajhiya lilladzi
          </text>
        </svg>
      );

    case 'umayyah':
      return (
        <svg
          viewBox="0 0 420 124"
          className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]"
          role="img"
          aria-label="Ilustrasi Garis Waktu Khalifah Bani Umayyah di Damaskus"
        >
          <rect x="10" y="10" width="400" height="24" fill="#3b8526" />
          <text x="210" y="26" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            LINIMASA BANI UMAYYAH DAMASKUS (41–132 H / 661–750 M)
          </text>
          <line x1="30" y1="62" x2="390" y2="62" stroke="#ffd84d" strokeWidth="3" />
          {[
            { x: 56, name: "Mu'awiyah I", note: 'Pendiri & Pos' },
            { x: 158, name: 'Abdul Malik', note: 'Dinar & Arab' },
            { x: 262, name: 'Al-Walid I', note: 'Masjid & Ekspansi' },
            { x: 364, name: 'Umar II', note: 'Adil & Hadis' },
          ].map((k) => (
            <g key={k.name}>
              <rect x={k.x - 42} y="44" width="84" height="34" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
              <text x={k.x} y="59" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold">
                {k.name}
              </text>
              <text x={k.x} y="71" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">
                {k.note}
              </text>
              <rect x={k.x - 4} y="82" width="8" height="8" fill="#6ee760" />
            </g>
          ))}
          <text x="210" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            Pusat Pemerintahan: Damaskus · 5 Diwan + Baitul Hikmah Awal
          </text>
        </svg>
      );

    case 'deskripsi':
      return (
        <svg
          viewBox="0 0 420 128"
          className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]"
          role="img"
          aria-label="Ilustrasi Struktur Teks Deskripsi dan Kaidah Peluluhan KTSP"
        >
          <rect x="10" y="10" width="124" height="62" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="72" y="28" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">
            1. IDENTIFIKASI
          </text>
          <text x="72" y="45" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            Nama, lokasi, dan
          </text>
          <text x="72" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            gambaran umum
          </text>

          <rect x="148" y="10" width="124" height="62" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="210" y="28" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            2. DESKRIPSI BAGIAN
          </text>
          <text x="210" y="45" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            Rincian panca indera:
          </text>
          <text x="210" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            lihat, dengar, rasa
          </text>

          <rect x="286" y="10" width="124" height="62" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="348" y="28" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">
            3. SIMPULAN/KESAN
          </text>
          <text x="348" y="45" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            Kesan umum dan
          </text>
          <text x="348" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            perasaan penulis
          </text>

          <rect x="10" y="82" width="400" height="36" fill="#2b2f3a" stroke="#ffd84d" strokeWidth="1.5" />
          <text x="210" y="97" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            RUMUS LULUH meN- + K-T-S-P (1 suku/konsonan tunggal): meN+pesona = memesona
          </text>
          <text x="210" y="111" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            di- (SPASI = Tempat: di rumah)  |  di- (GABUNG = Kerja Pasif: ditulis)
          </text>
        </svg>
      );

    case 'puisi':
      return (
        <svg
          viewBox="0 0 420 132"
          className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]"
          role="img"
          aria-label="Ilustrasi Perbandingan Pantun, Gurindam, dan Syair"
        >
          <rect x="10" y="10" width="126" height="112" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <rect x="18" y="18" width="110" height="20" fill="#3b8526" />
          <text x="73" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
            PANTUN
          </text>
          <text x="73" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            4 Baris · a-b-a-b
          </text>
          <text x="73" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
            Baris 1–2: Sampiran
          </text>
          <text x="73" y="91" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontWeight="bold">
            Baris 3–4: Isi
          </text>
          <text x="73" y="109" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            8–12 suku kata/baris
          </text>

          <rect x="147" y="10" width="126" height="112" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <rect x="155" y="18" width="110" height="20" fill="#c99a14" />
          <text x="210" y="32" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold">
            GURINDAM
          </text>
          <text x="210" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            2 Baris · a-a
          </text>
          <text x="210" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
            Baris 1: Syarat/Sebab
          </text>
          <text x="210" y="91" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold">
            Baris 2: Jawaban/Akibat
          </text>
          <text x="210" y="109" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            Nasihat moral padat
          </text>

          <rect x="284" y="10" width="126" height="112" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <rect x="292" y="18" width="110" height="20" fill="#2563eb" />
          <text x="347" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
            SYAIR
          </text>
          <text x="347" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">
            4 Baris · a-a-a-a
          </text>
          <text x="347" y="75" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="bold">
            Semua Baris = Isi
          </text>
          <text x="347" y="91" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">
            Tidak ada sampiran
          </text>
          <text x="347" y="109" textAnchor="middle" fill="#f4f1ea" fontSize="9">
            Mengisahkan cerita
          </text>
        </svg>
      );

    case 'prosedur':
      return (
        <svg
          viewBox="0 0 420 128"
          className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]"
          role="img"
          aria-label="Ilustrasi Alur Struktur dan Jenis Kalimat Teks Prosedur"
        >
          {[
            { x: 10, title: '1. TUJUAN', sub: 'Judul & Manfaat', border: '#6ee760' },
            { x: 112, title: '2. ALAT/BAHAN', sub: 'Takaran Baku', border: '#ffd84d' },
            { x: 214, title: '3. LANGKAH', sub: 'Urut + Imperatif', border: '#60a5fa' },
            { x: 316, title: '4. PENUTUP', sub: 'Ucapan Selamat', border: '#f472b6' },
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y="12" width="94" height="58" fill="#252932" stroke={box.border} strokeWidth="2" />
              <text x={box.x + 47} y="34" textAnchor="middle" fill={box.border} fontSize="9.5" fontWeight="bold">
                {box.title}
              </text>
              <text x={box.x + 47} y="52" textAnchor="middle" fill="#f4f1ea" fontSize="9">
                {box.sub}
              </text>
            </g>
          ))}

          <rect x="10" y="80" width="400" height="38" fill="#2b2f3a" stroke="#6ee760" strokeWidth="1.5" />
          <text x="210" y="96" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">
            IMPERATIF: &quot;Aduklah!&quot;  |  SARAN: &quot;Sebaiknya...&quot;  |  LARANGAN: &quot;Jangan...&quot;
          </text>
          <text x="210" y="110" textAnchor="middle" fill="#ffd84d" fontSize="9" fontFamily="JetBrains Mono, monospace">
            Adverbia Cara (perlahan), Alat (dengan sendok), &amp; Pelesapan kata berulang
          </text>
        </svg>
      );
  }
}
