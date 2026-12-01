import type { IllustrationType } from '../types/exam';

interface ChapterIllustrationProps {
  type: IllustrationType;
}

export function ChapterIllustration({ type }: ChapterIllustrationProps) {
  switch (type) {
    case 'tajwid':
      return (
        <svg viewBox="0 0 420 132" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Perbandingan Alif Lam Syamsiyyah dan Alif Lam Qamariyah">
          <rect x="10" y="10" width="194" height="112" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <rect x="20" y="20" width="24" height="24" fill="#ffd84d" />
          <rect x="26" y="26" width="12" height="12" fill="#f97316" />
          <text x="54" y="34" fill="#ffd84d" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ALIF LAM SYAMSIYYAH</text>
          <text x="20" y="60" fill="#f4f1ea" fontSize="10">Lam TIDAK dibaca (lebur)</text>
          <text x="20" y="76" fill="#cbd5e1" fontSize="10">Ciri: Ada TASYDID ( ّ )</text>
          <rect x="20" y="88" width="174" height="24" fill="#181a1f" stroke="#575e70" strokeWidth="1" />
          <text x="107" y="104" textAnchor="middle" fill="#6ee760" fontSize="11" fontWeight="bold">اَلشَّمْسُ → Asy-Syamsu</text>

          <rect x="216" y="10" width="194" height="112" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <rect x="226" y="20" width="24" height="24" fill="#3b8526" />
          <rect x="232" y="24" width="12" height="16" fill="#f4f1ea" />
          <rect x="238" y="26" width="8" height="12" fill="#3b8526" />
          <text x="260" y="34" fill="#6ee760" fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">ALIF LAM QAMARIYAH</text>
          <text x="226" y="60" fill="#f4f1ea" fontSize="10">Lam dibaca JELAS (izhhar)</text>
          <text x="226" y="76" fill="#cbd5e1" fontSize="10">Ciri: Ada SUKUN ( ْ ) di Lam</text>
          <rect x="226" y="88" width="174" height="24" fill="#181a1f" stroke="#575e70" strokeWidth="1" />
          <text x="313" y="104" textAnchor="middle" fill="#ffd84d" fontSize="11" fontWeight="bold">اَلْقَمَرُ → Al-Qamaru</text>
        </svg>
      );

    case 'sujud':
      return (
        <svg viewBox="0 0 420 132" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi 3 Jenis Sujud dalam Islam">
          <rect x="10" y="10" width="126" height="112" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <rect x="18" y="18" width="110" height="20" fill="#3b8526" />
          <text x="73" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">SUJUD SYUKUR</text>
          <text x="73" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">1x · Luar Salat</text>
          <text x="73" y="76" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">Saat dapat nikmat</text>
          <text x="73" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">atau selamat bahaya</text>
          <text x="73" y="108" textAnchor="middle" fill="#6ee760" fontSize="9">Hukum: Sunah</text>

          <rect x="147" y="10" width="126" height="112" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <rect x="155" y="18" width="110" height="20" fill="#c99a14" />
          <text x="210" y="32" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">SUJUD SAHWI</text>
          <text x="210" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">2x · Dalam Salat</text>
          <text x="210" y="76" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">Ragu, kurang, atau</text>
          <text x="210" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">kelebihan rakaat</text>
          <text x="210" y="108" textAnchor="middle" fill="#ffd84d" fontSize="9">Subhaana man laa yanaamu</text>

          <rect x="284" y="10" width="126" height="112" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <rect x="292" y="18" width="110" height="20" fill="#2563eb" />
          <text x="347" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">SUJUD TILAWAH</text>
          <text x="347" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">1x · Dalam/Luar</text>
          <text x="347" y="76" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">Baca atau dengar</text>
          <text x="347" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">15 Ayat Sajdah (۩)</text>
          <text x="347" y="108" textAnchor="middle" fill="#93c5fd" fontSize="9">Sajada wajhiya lilladzi</text>
        </svg>
      );

    case 'umayyah':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Garis Waktu Khalifah Bani Umayyah di Damaskus">
          <rect x="10" y="10" width="400" height="24" fill="#3b8526" />
          <text x="210" y="26" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">LINIMASA BANI UMAYYAH DAMASKUS (41–132 H / 661–750 M)</text>
          <line x1="30" y1="62" x2="390" y2="62" stroke="#ffd84d" strokeWidth="3" />
          {[
            { x: 56, name: "Mu'awiyah I", note: 'Pendiri & Pos' },
            { x: 158, name: 'Abdul Malik', note: 'Dinar & Arab' },
            { x: 262, name: 'Al-Walid I', note: 'Masjid & Ekspansi' },
            { x: 364, name: 'Umar II', note: 'Adil & Hadis' },
          ].map((k) => (
            <g key={k.name}>
              <rect x={k.x - 42} y="44" width="84" height="34" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
              <text x={k.x} y="59" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold">{k.name}</text>
              <text x={k.x} y="71" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">{k.note}</text>
              <rect x={k.x - 4} y="82" width="8" height="8" fill="#6ee760" />
            </g>
          ))}
          <text x="210" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Pusat: Damaskus · 5 Diwan Negara · Ilmu Nahwu (Ad-Du&apos;ali)</text>
        </svg>
      );

    case 'deskripsi':
      return (
        <svg viewBox="0 0 420 128" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Struktur Teks Deskripsi dan Kaidah Peluluhan KTSP">
          <rect x="10" y="10" width="124" height="62" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="72" y="28" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">1. IDENTIFIKASI</text>
          <text x="72" y="45" textAnchor="middle" fill="#f4f1ea" fontSize="9">Nama, lokasi, dan</text>
          <text x="72" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">gambaran umum</text>
          <rect x="148" y="10" width="124" height="62" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="210" y="28" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">2. DESKRIPSI BAGIAN</text>
          <text x="210" y="45" textAnchor="middle" fill="#f4f1ea" fontSize="9">Rincian pancaindra:</text>
          <text x="210" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">lihat, dengar, rasa</text>
          <rect x="286" y="10" width="124" height="62" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="348" y="28" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">3. SIMPULAN/KESAN</text>
          <text x="348" y="45" textAnchor="middle" fill="#f4f1ea" fontSize="9">Kesan umum dan</text>
          <text x="348" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">perasaan penulis</text>
          <rect x="10" y="82" width="400" height="36" fill="#2b2f3a" stroke="#ffd84d" strokeWidth="1.5" />
          <text x="210" y="97" textAnchor="middle" fill="#ffd84d" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono, monospace">K-P-S-T + VOKAL (2+ suku) LULUH: memesona  |  + KONSONAN: memproses</text>
          <text x="210" y="111" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontFamily="JetBrains Mono, monospace">di- (SPASI = Tempat: di rumah)  |  di- (GABUNG = Kerja Pasif: ditulis)</text>
        </svg>
      );

    case 'puisi':
      return (
        <svg viewBox="0 0 420 132" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Perbandingan Pantun, Gurindam, dan Syair">
          <rect x="10" y="10" width="126" height="112" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <rect x="18" y="18" width="110" height="20" fill="#3b8526" />
          <text x="73" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">PANTUN</text>
          <text x="73" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">4 Baris · a-b-a-b</text>
          <text x="73" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Baris 1–2: Sampiran</text>
          <text x="73" y="91" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontWeight="bold">Baris 3–4: Isi</text>
          <text x="73" y="109" textAnchor="middle" fill="#f4f1ea" fontSize="9">8–12 suku kata/baris</text>

          <rect x="147" y="10" width="126" height="112" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <rect x="155" y="18" width="110" height="20" fill="#c99a14" />
          <text x="210" y="32" textAnchor="middle" fill="#181a1f" fontSize="10" fontWeight="bold">GURINDAM</text>
          <text x="210" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">2 Baris · a-a</text>
          <text x="210" y="75" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Baris 1: Syarat/Sebab</text>
          <text x="210" y="91" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold">Baris 2: Jawaban/Akibat</text>
          <text x="210" y="109" textAnchor="middle" fill="#f4f1ea" fontSize="9">10–14 suku kata/baris</text>

          <rect x="284" y="10" width="126" height="112" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <rect x="292" y="18" width="110" height="20" fill="#2563eb" />
          <text x="347" y="32" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">SYAIR</text>
          <text x="347" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">4 Baris · a-a-a-a</text>
          <text x="347" y="75" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="bold">Semua Baris = Isi</text>
          <text x="347" y="91" textAnchor="middle" fill="#cbd5e1" fontSize="9.5">Tidak ada sampiran</text>
          <text x="347" y="109" textAnchor="middle" fill="#f4f1ea" fontSize="9">8–14 suku kata/baris</text>
        </svg>
      );

    case 'prosedur':
      return (
        <svg viewBox="0 0 420 128" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Alur Struktur dan Jenis Kalimat Teks Prosedur">
          {[
            { x: 10, title: '1. TUJUAN', sub: 'Judul & Manfaat', border: '#6ee760' },
            { x: 112, title: '2. ALAT/BAHAN', sub: 'Takaran Baku', border: '#ffd84d' },
            { x: 214, title: '3. LANGKAH', sub: 'Urut + Imperatif', border: '#60a5fa' },
            { x: 316, title: '4. PENUTUP', sub: 'Ucapan Selamat', border: '#f472b6' },
          ].map((box) => (
            <g key={box.title}>
              <rect x={box.x} y="12" width="94" height="58" fill="#252932" stroke={box.border} strokeWidth="2" />
              <text x={box.x + 47} y="34" textAnchor="middle" fill={box.border} fontSize="9.5" fontWeight="bold">{box.title}</text>
              <text x={box.x + 47} y="52" textAnchor="middle" fill="#f4f1ea" fontSize="9">{box.sub}</text>
            </g>
          ))}
          <rect x="10" y="80" width="400" height="38" fill="#2b2f3a" stroke="#6ee760" strokeWidth="1.5" />
          <text x="210" y="96" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">IMPERATIF: &quot;Aduklah!&quot;  |  SARAN: &quot;Sebaiknya...&quot;  |  LARANGAN: &quot;Jangan...&quot;</text>
          <text x="210" y="110" textAnchor="middle" fill="#ffd84d" fontSize="9" fontFamily="JetBrains Mono, monospace">Adverbia Cara (perlahan), Alat (dengan sendok), &amp; Pelesapan kata berulang</text>
        </svg>
      );

    case 'pancasila':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Linimasa Sejarah Kelahiran Pancasila">
          <rect x="10" y="10" width="400" height="24" fill="#9e2323" />
          <text x="210" y="26" textAnchor="middle" fill="#ffd84d" fontSize="10.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">LINIMASA LAHIRNYA PANCASILA (MEI–AGUSTUS 1945)</text>
          <line x1="30" y1="62" x2="390" y2="62" stroke="#ffd84d" strokeWidth="3" />
          {[
            { x: 56, name: '29 Mei–1 Jun', note: 'Sidang BPUPK I' },
            { x: 158, name: '22 Juni 1945', note: 'Piagam Jakarta' },
            { x: 262, name: '10–17 Jul', note: 'Sidang BPUPK II' },
            { x: 364, name: '18 Ags 1945', note: 'Sah di PPKI' },
          ].map((k) => (
            <g key={k.name}>
              <rect x={k.x - 42} y="44" width="84" height="34" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
              <text x={k.x} y="59" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold">{k.name}</text>
              <text x={k.x} y="71" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">{k.note}</text>
            </g>
          ))}
          <text x="210" y="108" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Soekarno 1 Juni · Panitia Sembilan · Pengesahan PPKI 18 Agustus 1945</text>
        </svg>
      );

    case 'norma':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Empat Jenis Norma dalam Masyarakat">
          {[
            { x: 10, t: 'NORMA AGAMA', s: 'Wahyu Tuhan', p: 'Sanksi Dosa', c: '#6ee760' },
            { x: 112, t: 'KESUSILAAN', s: 'Hati Nurani', p: 'Menyesal/Malu', c: '#ffd84d' },
            { x: 214, t: 'KESOPANAN', s: 'Adat/Pergaulan', p: 'Cemooh Sosial', c: '#60a5fa' },
            { x: 316, t: 'NORMA HUKUM', s: 'Negara/UU', p: 'Tegas & Memaksa', c: '#f87171' },
          ].map((n) => (
            <g key={n.t}>
              <rect x={n.x} y="14" width="94" height="94" fill="#252932" stroke={n.c} strokeWidth="2" />
              <text x={n.x + 47} y="34" textAnchor="middle" fill={n.c} fontSize="9.5" fontWeight="bold">{n.t}</text>
              <text x={n.x + 47} y="60" textAnchor="middle" fill="#f4f1ea" fontSize="9">{n.s}</text>
              <text x={n.x + 47} y="88" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">{n.p}</text>
            </g>
          ))}
        </svg>
      );

    case 'bilangan':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Garis Bilangan Bulat dan Pecahan Rasional">
          <rect x="10" y="10" width="400" height="22" fill="#1f4f9c" />
          <text x="210" y="25" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold" fontFamily="JetBrains Mono, monospace">GARIS BILANGAN BULAT &amp; URUTAN OPERASI (KaBaTaKu)</text>
          <line x1="30" y1="62" x2="390" y2="62" stroke="#cbd5e1" strokeWidth="2" />
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v, i) => {
            const x = 44 + i * 41.5;
            return (
              <g key={v}>
                <line x1={x} y1="56" x2={x} y2="68" stroke={v === 0 ? '#ffd84d' : '#6ee760'} strokeWidth="2" />
                <text x={x} y="83" textAnchor="middle" fill={v < 0 ? '#ff9999' : v === 0 ? '#ffd84d' : '#6ee760'} fontSize="11" fontWeight="bold" fontFamily="JetBrains Mono, monospace">{v}</text>
              </g>
            );
          })}
          <text x="210" y="108" textAnchor="middle" fill="#f4f1ea" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Makin ke kiri nilainya kecil · Makin ke kanan nilainya besar</text>
        </svg>
      );

    case 'rasio':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Diagram Rasio, Skala Peta, dan Laju Satuan">
          <rect x="10" y="12" width="126" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="73" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">RASIO a : b</text>
          <text x="73" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Sederhanakan dengan</text>
          <text x="73" y="74" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold">bagi FPB (satuan sama)</text>
          <rect x="147" y="12" width="126" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="210" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">SKALA PETA</text>
          <text x="210" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">Skala = JP : JS</text>
          <text x="210" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">1 km = 100.000 cm</text>
          <rect x="284" y="12" width="126" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="347" y="34" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">LAJU SATUAN</text>
          <text x="347" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Harga/kg, km/jam</text>
          <text x="347" y="76" textAnchor="middle" fill="#6ee760" fontSize="9">Bandingkan per 1 unit</text>
        </svg>
      );

    case 'sains':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Tahapan Metode Ilmiah dan Besaran Pokok SI">
          {['Observasi', 'Hipotesis', 'Eksperimen', 'Analisis', 'Kesimpulan'].map((st, idx) => (
            <g key={st}>
              <rect x={12 + idx * 80} y="16" width="74" height="44" fill="#252932" stroke="#6ee760" strokeWidth="2" />
              <text x={49 + idx * 80} y="34" textAnchor="middle" fill="#ffd84d" fontSize="9" fontWeight="bold">0{idx + 1}</text>
              <text x={49 + idx * 80} y="49" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">{st}</text>
            </g>
          ))}
          <rect x="12" y="72" width="396" height="40" fill="#2b2f3a" stroke="#ffd84d" strokeWidth="1.5" />
          <text x="210" y="90" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontWeight="bold" fontFamily="JetBrains Mono, monospace">7 BESARAN POKOK SI: Panjang (m), Massa (kg), Waktu (s), Suhu (K)</text>
          <text x="210" y="104" textAnchor="middle" fill="#6ee760" fontSize="9" fontFamily="JetBrains Mono, monospace">Kuat Arus (A), Intensitas Cahaya (cd), Jumlah Zat (mol)</text>
        </svg>
      );

    case 'zat':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Model Partikel Zat Padat, Cair, dan Gas serta Massa Jenis">
          <rect x="10" y="12" width="126" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="73" y="30" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">ZAT PADAT</text>
          <text x="73" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Partikel rapat teratur</text>
          <text x="73" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Bentuk &amp; volume tetap</text>
          <rect x="147" y="12" width="126" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="210" y="30" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">ZAT CAIR</text>
          <text x="210" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Partikel agak renggang</text>
          <text x="210" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Volume tetap, ikut wadah</text>
          <rect x="284" y="12" width="126" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="347" y="30" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">ZAT GAS</text>
          <text x="347" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Partikel bebas &amp; jauh</text>
          <text x="347" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Bentuk &amp; volume berubah</text>
          <text x="210" y="99" textAnchor="middle" fill="#ffd84d" fontSize="9" fontWeight="bold" fontFamily="JetBrains Mono, monospace">Massa Jenis: rho = m / V  (kg/m³ atau g/cm³)</text>
        </svg>
      );

    case 'kalor':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Perbandingan Skala Suhu dan Perpindahan Kalor">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="108" y="32" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">SKALA TERMOMETER</text>
          <text x="108" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9.5" fontFamily="JetBrains Mono, monospace">C : R : (F-32) = 5 : 4 : 9</text>
          <text x="108" y="76" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Kelvin = C + 273 (SI)</text>
          <text x="108" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="JetBrains Mono, monospace">Q = m · c · delta T</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="312" y="32" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">PERPINDAHAN KALOR</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Konduksi: Zat padat (logam)</text>
          <text x="312" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">Konveksi: Aliran cair &amp; gas</text>
          <text x="312" y="94" textAnchor="middle" fill="#f4f1ea" fontSize="9">Radiasi: Tanpa medium (cahaya)</text>
        </svg>
      );

    case 'gerak':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Diagram Gerak, Kelajuan, dan Hukum Newton">
          <rect x="10" y="12" width="126" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="73" y="32" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">HUKUM I NEWTON</text>
          <text x="73" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontFamily="JetBrains Mono, monospace">Sigma F = 0</text>
          <text x="73" y="78" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">Kelembaman / Inersia</text>
          <rect x="147" y="12" width="126" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="210" y="32" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">HUKUM II NEWTON</text>
          <text x="210" y="56" textAnchor="middle" fill="#6ee760" fontSize="10" fontFamily="JetBrains Mono, monospace">F = m · a</text>
          <text x="210" y="78" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">Percepatan sebanding F</text>
          <rect x="284" y="12" width="126" height="98" fill="#252932" stroke="#f87171" strokeWidth="2" />
          <text x="347" y="32" textAnchor="middle" fill="#fca5a5" fontSize="10" fontWeight="bold">HUKUM III NEWTON</text>
          <text x="347" y="56" textAnchor="middle" fill="#ffd84d" fontSize="10" fontFamily="JetBrains Mono, monospace">F aksi = -F reaksi</text>
          <text x="347" y="78" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">Sama besar, berlawanan</text>
        </svg>
      );

    case 'peta':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Letak Astronomis, Geografis Indonesia, dan Komponen Peta">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="108" y="32" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">LETAK INDONESIA</text>
          <text x="108" y="54" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontFamily="JetBrains Mono, monospace">6° LU – 11° LS</text>
          <text x="108" y="72" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontFamily="JetBrains Mono, monospace">95° BT – 141° BT</text>
          <text x="108" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Silang 2 Benua &amp; 2 Samudra</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="312" y="32" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">KOMPONEN PETA</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Judul, Skala, Orientasi,</text>
          <text x="312" y="72" textAnchor="middle" fill="#f4f1ea" fontSize="9">Simbol, Legenda, Inset,</text>
          <text x="312" y="90" textAnchor="middle" fill="#f4f1ea" fontSize="9">Garis Astronomis, Sumber</text>
        </svg>
      );

    case 'praaksara':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Periodisasi Masa Praaksara Indonesia">
          {[
            { x: 10, t: 'PALEOLITIKUM', s: 'Berburu & Meramu', c: '#ffd84d' },
            { x: 112, t: 'MESOLITIKUM', s: 'Kjokkenmoddinger', c: '#6ee760' },
            { x: 214, t: 'NEOLITIKUM', s: 'Bercocok Tanam', c: '#60a5fa' },
            { x: 316, t: 'PERUNDAGIAN', s: 'Logam & Perunggu', c: '#f472b6' },
          ].map((p) => (
            <g key={p.t}>
              <rect x={p.x} y="16" width="94" height="90" fill="#252932" stroke={p.c} strokeWidth="2" />
              <text x={p.x + 47} y="40" textAnchor="middle" fill={p.c} fontSize="9" fontWeight="bold">{p.t}</text>
              <text x={p.x + 47} y="68" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">{p.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'english_about':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Pronouns and Simple Present Tense Chart">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="108" y="32" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">TO BE (SIMPLE PRESENT)</text>
          <text x="108" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">I → am</text>
          <text x="108" y="72" textAnchor="middle" fill="#ffd84d" fontSize="9.5">He / She / It → is</text>
          <text x="108" y="90" textAnchor="middle" fill="#6ee760" fontSize="9.5">You / We / They → are</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="312" y="32" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">VERB + S / ES</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">I / You / We / They + V1</text>
          <text x="312" y="72" textAnchor="middle" fill="#6ee760" fontSize="9">He / She / It + V1-s/es</text>
          <text x="312" y="90" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Example: Galang likes fishing.</text>
        </svg>
      );

    case 'english_culinary':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Taste Adjectives and Recipe Sequence Words">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="108" y="32" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">TASTE &amp; TEXTURE</text>
          <text x="108" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9.5">Sweet · Salty · Spicy · Sour</text>
          <text x="108" y="74" textAnchor="middle" fill="#6ee760" fontSize="9.5">Crispy · Savory · Soft · Bitter</text>
          <text x="108" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Articles: a / an (singular), some</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="312" y="32" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">SECRET RECIPE STEPS</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">First, Peel... / Next, Cut...</text>
          <text x="312" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">Then, Stir... / Finally, Serve!</text>
          <text x="312" y="94" textAnchor="middle" fill="#ffd84d" fontSize="8.5">Uses Imperative Verbs (V1)</text>
        </svg>
      );

    case 'komputasional':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="4 Pilar Berpikir Komputasional dan Struktur Data">
          {[
            { x: 10, t: 'DEKOMPOSISI', s: 'Pecah Masalah', c: '#6ee760' },
            { x: 112, t: 'POLA', s: 'Cari Kemiripan', c: '#ffd84d' },
            { x: 214, t: 'ABSTRAKSI', s: 'Fokus Hal Inti', c: '#60a5fa' },
            { x: 316, t: 'ALGORITMA', s: 'Langkah Urut', c: '#f472b6' },
          ].map((p) => (
            <g key={p.t}>
              <rect x={p.x} y="14" width="94" height="58" fill="#252932" stroke={p.c} strokeWidth="2" />
              <text x={p.x + 47} y="34" textAnchor="middle" fill={p.c} fontSize="9" fontWeight="bold">{p.t}</text>
              <text x={p.x + 47} y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">{p.s}</text>
            </g>
          ))}
          <rect x="10" y="82" width="400" height="30" fill="#2b2f3a" stroke="#ffd84d" strokeWidth="1.5" />
          <text x="210" y="101" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Tumpukan (LIFO) vs Antrean (FIFO) · Biner (Basis 2: 0 &amp; 1)</text>
        </svg>
      );

    case 'hardware':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Siklus Input Proses Output dan Penyimpanan Komputer">
          {[
            { x: 12, t: 'INPUT', s: 'Keyboard, Mouse', c: '#6ee760' },
            { x: 114, t: 'PROSES', s: 'CPU & RAM', c: '#ffd84d' },
            { x: 216, t: 'OUTPUT', s: 'Monitor, Printer', c: '#60a5fa' },
            { x: 318, t: 'STORAGE', s: 'SSD / Flashdisk', c: '#f472b6' },
          ].map((h) => (
            <g key={h.t}>
              <rect x={h.x} y="18" width="90" height="86" fill="#252932" stroke={h.c} strokeWidth="2" />
              <text x={h.x + 45} y="44" textAnchor="middle" fill={h.c} fontSize="10" fontWeight="bold">{h.t}</text>
              <text x={h.x + 45} y="70" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">{h.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'senirupa':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Unsur Rupa Dasar dan Teknik Menggambar">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="108" y="32" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">UNSUR RUPA DASAR</text>
          <text x="108" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Titik · Garis · Bidang · Bentuk</text>
          <text x="108" y="74" textAnchor="middle" fill="#6ee760" fontSize="9">Warna · Tekstur · Gelap Terang</text>
          <text x="108" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Warna Primer: Merah, Kuning, Biru</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="312" y="32" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">TEKNIK &amp; KOMPOSISI</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Arsir · Dusel · Pointilis · Aquarel</text>
          <text x="312" y="74" textAnchor="middle" fill="#ffd84d" fontSize="9">Komposisi Simetris &amp; Asimetris</text>
          <text x="312" y="94" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Teknik Grid / Skala Alam Benda</text>
        </svg>
      );

    case 'pola':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Pola Organis vs Pola Geometris dalam Mendesain">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="108" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">POLA ORGANIS</text>
          <text x="108" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Terinspirasi bentuk alam bebas:</text>
          <text x="108" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="9">daun, bunga, ombak, cangkang</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="312" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">POLA GEOMETRIS</text>
          <text x="312" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Pengulangan bangun teratur:</text>
          <text x="312" y="78" textAnchor="middle" fill="#cbd5e1" fontSize="9">segitiga, persegi, lingkaran</text>
        </svg>
      );

    case 'bolabesar':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Gerak Spesifik Sepak Bola, Bola Voli, dan Bola Basket">
          <rect x="10" y="12" width="126" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="73" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">SEPAK BOLA</text>
          <text x="73" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Passing kaki dalam</text>
          <text x="73" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Kontrol &amp; Shooting</text>
          <rect x="147" y="12" width="126" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="210" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">BOLA VOLI</text>
          <text x="210" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Passing Bawah &amp; Atas</text>
          <text x="210" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Servis Bawah / Atas</text>
          <rect x="284" y="12" width="126" height="98" fill="#252932" stroke="#f97316" strokeWidth="2" />
          <text x="347" y="34" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="bold">BOLA BASKET</text>
          <text x="347" y="58" textAnchor="middle" fill="#f4f1ea" fontSize="9">Chest / Bounce Pass</text>
          <text x="347" y="76" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">Dribble &amp; Lay-up</text>
        </svg>
      );

    case 'atletik':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Aba-aba Start Jongkok Lari Jarak Pendek dan Teknik Pencak Silat">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="108" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">START JONGKOK (SPRINT)</text>
          <text x="108" y="56" textAnchor="middle" fill="#f4f1ea" fontSize="9">1. Bersedia (lutut di tanah)</text>
          <text x="108" y="74" textAnchor="middle" fill="#6ee760" fontSize="9">2. Siap (panggul terangkat)</text>
          <text x="108" y="92" textAnchor="middle" fill="#93c5fd" fontSize="9">3. Ya! (tolak kaki kuat)</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="312" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">ATLETIK &amp; BELA DIRI</text>
          <text x="312" y="56" textAnchor="middle" fill="#f4f1ea" fontSize="9">Lompat Jauh: Awalan-Tolakan</text>
          <text x="312" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">Melayang-Mendarat 2 kaki</text>
          <text x="312" y="92" textAnchor="middle" fill="#ffd84d" fontSize="9">Silat: Kuda-kuda &amp; Tangkisan</text>
        </svg>
      );

    case 'kerajinan':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Klasifikasi Bahan Serat dan Bahan Lunak Kerajinan">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="108" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">BAHAN SERAT ALAM</text>
          <text x="108" y="56" textAnchor="middle" fill="#f4f1ea" fontSize="9">Tumbuhan: Eceng gondok, kapas</text>
          <text x="108" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">Hewan: Wol domba, ulat sutra</text>
          <text x="108" y="92" textAnchor="middle" fill="#ffd84d" fontSize="8.5">Teknik: Menenun, Menganyam</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="312" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">BAHAN LUNAK</text>
          <text x="312" y="56" textAnchor="middle" fill="#f4f1ea" fontSize="9">Alam: Tanah liat, getah nyatu</text>
          <text x="312" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">Buatan: Sabun, lilin, gips</text>
          <text x="312" y="92" textAnchor="middle" fill="#6ee760" fontSize="8.5">Teknik: Pilin, Pijit, Lempeng</text>
        </svg>
      );

    case 'pengolahan':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Teknik Pengolahan Pangan Panas Basah vs Panas Kering">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="108" y="34" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">PANAS BASAH (MOIST HEAT)</text>
          <text x="108" y="56" textAnchor="middle" fill="#f4f1ea" fontSize="9">Boiling (merebus) · Steaming</text>
          <text x="108" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">(mengukus) · Blanching (sebentar)</text>
          <text x="108" y="92" textAnchor="middle" fill="#6ee760" fontSize="8.5">Menggunakan cairan air/kaldu</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#f97316" strokeWidth="2" />
          <text x="312" y="34" textAnchor="middle" fill="#fdba74" fontSize="10" fontWeight="bold">PANAS KERING (DRY HEAT)</text>
          <text x="312" y="56" textAnchor="middle" fill="#f4f1ea" fontSize="9">Deep/Shallow Frying (goreng)</text>
          <text x="312" y="74" textAnchor="middle" fill="#f4f1ea" fontSize="9">Baking (oven) · Grilling (bakar)</text>
          <text x="312" y="92" textAnchor="middle" fill="#ffd84d" fontSize="8.5">Tanpa cairan air langsung</text>
        </svg>
      );

    case 'jawadeskripsi':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Struktur Teks Dheskriptif lan Tembung Andhahan Basa Jawa">
          <rect x="10" y="12" width="126" height="60" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="73" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">1. IDHENTIFIKASI</text>
          <text x="73" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Titikan umum objek</text>
          <rect x="147" y="12" width="126" height="60" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="210" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">2. KLASIFIKASI</text>
          <text x="210" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Perangan rinci objek</text>
          <rect x="284" y="12" width="126" height="60" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="347" y="34" textAnchor="middle" fill="#93c5fd" fontSize="10" fontWeight="bold">3. DHESKRIPSI</text>
          <text x="347" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Gambaran pancadriya</text>
          <rect x="10" y="82" width="400" height="30" fill="#2b2f3a" stroke="#ffd84d" strokeWidth="1.5" />
          <text x="210" y="101" textAnchor="middle" fill="#ffd84d" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Tembung Lingga (kata dasar) + Ater-ater/Seselan/Panambang = Tembung Andhahan</text>
        </svg>
      );

    case 'unggahungguh':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Tingkatan Unggah-Ungguh Basa Jawa">
          {[
            { x: 10, t: 'NGOKO LUGU', s: 'Kanca raket/sebaya', c: '#6ee760' },
            { x: 112, t: 'NGOKO ALUS', s: 'Ngajeni ning raket', c: '#ffd84d' },
            { x: 214, t: 'KRAMA LUGU', s: 'Wong anyar/durung raket', c: '#60a5fa' },
            { x: 316, t: 'KRAMA ALUS', s: 'Anak marang wong tuwa/guru', c: '#f472b6' },
          ].map((u) => (
            <g key={u.t}>
              <rect x={u.x} y="16" width="94" height="90" fill="#252932" stroke={u.c} strokeWidth="2" />
              <text x={u.x + 47} y="40" textAnchor="middle" fill={u.c} fontSize="9" fontWeight="bold">{u.t}</text>
              <text x={u.x + 47} y="68" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">{u.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'musik':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Teknik Vokal dan Klasifikasi Alat Musik">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#38bdf8" strokeWidth="2" />
          <text x="108" y="34" textAnchor="middle" fill="#38bdf8" fontSize="10" fontWeight="bold">TEKNIK VOKAL &amp; SUARA</text>
          <text x="108" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Pernapasan Diafragma (Terbaik)</text>
          <text x="108" y="72" textAnchor="middle" fill="#ffd84d" fontSize="9">Artikulasi · Intonasi · Phrasering</text>
          <text x="108" y="92" textAnchor="middle" fill="#6ee760" fontSize="8.5">Putri: Sopran-Alto | Putra: Tenor-Bas</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="312" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">FUNGSI ALAT MUSIK</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Ritmis: Kendang, Rebana, Drum</text>
          <text x="312" y="72" textAnchor="middle" fill="#f4f1ea" fontSize="9">Melodis: Pianika, Rekorder, Suling</text>
          <text x="312" y="92" textAnchor="middle" fill="#93c5fd" fontSize="8.5">Harmonis: Gitar, Piano, Sasando</text>
        </svg>
      );

    case 'tari':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Unsur Gerak Tari Ruang Tenaga Waktu">
          {[
            { x: 10, t: 'RUANG', d1: 'Volume gerak & level', d2: 'Pola lantai lurus/lengkung', c: '#fb7185' },
            { x: 147, t: 'TENAGA', d1: 'Intensitas & aksen gerak', d2: 'Kuat, sedang, lembut', c: '#ffd84d' },
            { x: 284, t: 'WAKTU', d1: 'Tempo cepat/sedang/lambat', d2: 'Ritme & durasi tarian', c: '#6ee760' },
          ].map((el) => (
            <g key={el.t}>
              <rect x={el.x} y="14" width="126" height="94" fill="#252932" stroke={el.c} strokeWidth="2" />
              <text x={el.x + 63} y="38" textAnchor="middle" fill={el.c} fontSize="10.5" fontWeight="bold">{el.t}</text>
              <text x={el.x + 63} y="62" textAnchor="middle" fill="#f4f1ea" fontSize="9">{el.d1}</text>
              <text x={el.x + 63} y="82" textAnchor="middle" fill="#cbd5e1" fontSize="8.5">{el.d2}</text>
            </g>
          ))}
        </svg>
      );

    case 'btq':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Makharijul Huruf dan Hukum Nun Sukun At-Tartil">
          <rect x="10" y="12" width="196" height="98" fill="#252932" stroke="#6ee760" strokeWidth="2" />
          <text x="108" y="34" textAnchor="middle" fill="#6ee760" fontSize="10" fontWeight="bold">5 MAKHARIJUL HURUF</text>
          <text x="108" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Al-Jauf (Rongga) · Al-Halq (Tenggorokan)</text>
          <text x="108" y="72" textAnchor="middle" fill="#f4f1ea" fontSize="9">Al-Lisan (Lidah) · Asy-Syafatain (Bibir)</text>
          <text x="108" y="92" textAnchor="middle" fill="#ffd84d" fontSize="9">Al-Khaisyum (Pangkal Hidung / Ghunnah)</text>
          <rect x="214" y="12" width="196" height="98" fill="#252932" stroke="#ffd84d" strokeWidth="2" />
          <text x="312" y="34" textAnchor="middle" fill="#ffd84d" fontSize="10" fontWeight="bold">HUKUM NUN SUKUN &amp; MAD</text>
          <text x="312" y="54" textAnchor="middle" fill="#f4f1ea" fontSize="9">Idzhar · Idgham Bi/Bila · Iqlab · Ikhfa</text>
          <text x="312" y="72" textAnchor="middle" fill="#93c5fd" fontSize="9">Mim Sukun: Ikhfa Syafawi, Mimi, Idzhar</text>
          <text x="312" y="92" textAnchor="middle" fill="#6ee760" fontSize="9">Mad Thabi&apos;i = 2 Harakat (1 Alif)</text>
        </svg>
      );

    case 'aljabar':
      return (
        <svg viewBox="0 0 420 124" className="w-full h-auto bg-[#181a1f] border-2 border-[#0d0e12]" role="img" aria-label="Ilustrasi Unsur Bentuk Aljabar">
          <rect x="10" y="12" width="400" height="98" fill="#252932" stroke="#60a5fa" strokeWidth="2" />
          <text x="210" y="38" textAnchor="middle" fill="#ffd84d" fontSize="16" fontWeight="bold" fontFamily="JetBrains Mono, monospace">5x  +  3y  -  7</text>
          <rect x="28" y="54" width="114" height="44" fill="#181a1f" stroke="#6ee760" strokeWidth="1.5" />
          <text x="85" y="72" textAnchor="middle" fill="#6ee760" fontSize="9.5" fontWeight="bold">KOEFISIEN: 5 dan 3</text>
          <text x="85" y="88" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">Angka pengali variabel</text>
          <rect x="153" y="54" width="114" height="44" fill="#181a1f" stroke="#60a5fa" strokeWidth="1.5" />
          <text x="210" y="72" textAnchor="middle" fill="#93c5fd" fontSize="9.5" fontWeight="bold">VARIABEL: x dan y</text>
          <text x="210" y="88" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">Huruf peubah nilai</text>
          <rect x="278" y="54" width="114" height="44" fill="#181a1f" stroke="#f97316" strokeWidth="1.5" />
          <text x="335" y="72" textAnchor="middle" fill="#fdba74" fontSize="9.5" fontWeight="bold">KONSTANTA: -7</text>
          <text x="335" y="88" textAnchor="middle" fill="#f4f1ea" fontSize="8.5">Suku tetap tanpa huruf</text>
        </svg>
      );
  }
}
