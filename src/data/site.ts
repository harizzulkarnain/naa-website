// ─────────────────────────────────────────────────────────────
// Single source of truth for firm facts. Edit here, not in pages.
// Anything marked TBC is pending client confirmation (docs/PLAN.md §11).
// ─────────────────────────────────────────────────────────────

export type Lang = 'en' | 'ms';
export type L10n = Record<Lang, string>;

export const firm = {
  name: 'Nik Akman & Associates',
  shortName: 'NAA',
  regNo: '0304805-V',
  founded: 2000,
  // Firm registration no. N028: issuing body to be confirmed. Not shown until confirmed.
  firmRegNo: null as string | null,
  siteUrl: 'https://www.naassociates.com.my', // domain to be purchased
};

// Contact details: client to decide. null = not shown; buttons fall back to the Contact page.
export const contact = {
  whatsapp: null as string | null, // international format, digits only, e.g. '60123456789'
  phone: null as string | null,
  email: null as string | null,
  formEndpoint: null as string | null, // set when hosting/form service is chosen
};

export const offices = [
  {
    id: 'kota-bharu',
    name: { en: 'Kota Bharu (Main Office)', ms: 'Kota Bharu (Ibu Pejabat)' } as L10n,
    state: { en: 'Kelantan', ms: 'Kelantan' } as L10n,
    lines: ['Lot 268, 1st & 2nd Floor, Petak 5', '(Depan Istana Kota Lama), Jalan Sultanah Zainab', '15050 Kota Bharu, Kelantan'],
    phone: null as string | null,
    mapQuery: 'Lot 268 Jalan Sultanah Zainab 15050 Kota Bharu Kelantan',
  },
  {
    id: 'shah-alam',
    name: { en: 'Selangor Branch', ms: 'Cawangan Selangor' } as L10n,
    state: { en: 'Selangor', ms: 'Selangor' } as L10n,
    lines: ['No. 39-2 (1st Floor), Jalan Elektron U16/D', 'Denai Alam', '40160 Shah Alam, Selangor'],
    phone: null as string | null,
    mapQuery: '39-2 Jalan Elektron U16/D Denai Alam 40160 Shah Alam Selangor',
  },
];

export const services: {
  id: string;
  title: L10n;
  short: L10n;
  body: L10n;
  points: Record<Lang, string[]>;
}[] = [
  {
    id: 'cooperative-audit',
    title: { en: 'Cooperative Audit', ms: 'Audit Koperasi' },
    short: {
      en: 'Annual audits of cooperative accounts, carried out by a chartered cooperative auditor.',
      ms: 'Audit tahunan akaun koperasi oleh juruaudit koperasi bertauliah.',
    },
    body: {
      en: 'We audit the annual accounts of cooperatives and report on them clearly, so boards and members can rely on the numbers.',
      ms: 'Kami mengaudit akaun tahunan koperasi dan melaporkannya dengan jelas, supaya lembaga dan anggota boleh bergantung pada angka tersebut.',
    },
    points: {
      en: ['Annual audit of cooperative financial statements', 'Audit reports for the board and general meeting', 'Findings and practical recommendations on internal controls'],
      ms: ['Audit tahunan penyata kewangan koperasi', 'Laporan audit untuk lembaga dan mesyuarat agung', 'Penemuan dan cadangan praktikal mengenai kawalan dalaman'],
    },
  },
  {
    id: 'tax',
    title: { en: 'Tax Advisory, Compliance & Consultancy', ms: 'Nasihat, Pematuhan & Perundingan Cukai' },
    short: {
      en: 'Filing, planning and dealings with LHDN for individuals and businesses.',
      ms: 'Pemfailan, perancangan dan urusan dengan LHDN untuk individu dan perniagaan.',
    },
    body: {
      en: 'From annual returns to tax planning and LHDN queries, we keep you compliant and help you understand your position.',
      ms: 'Daripada borang nyata tahunan hingga perancangan cukai dan pertanyaan LHDN, kami memastikan anda patuh dan memahami kedudukan cukai anda.',
    },
    points: {
      en: ['Personal and business income tax returns', 'Company tax computation and filing', 'Tax planning and advisory', 'Support with LHDN queries and reviews'],
      ms: ['Borang nyata cukai pendapatan individu dan perniagaan', 'Pengiraan dan pemfailan cukai syarikat', 'Perancangan dan nasihat cukai', 'Bantuan berkaitan pertanyaan dan semakan LHDN'],
    },
  },
  {
    id: 'accounting',
    title: { en: 'Accounting', ms: 'Perakaunan' },
    short: {
      en: 'Bookkeeping, management accounts and year-end financial statements.',
      ms: 'Simpan kira, akaun pengurusan dan penyata kewangan akhir tahun.',
    },
    body: {
      en: 'Accurate books are the base for tax, financing and decisions. We keep your records in order so the year-end is straightforward.',
      ms: 'Rekod yang tepat ialah asas kepada cukai, pembiayaan dan keputusan perniagaan. Kami menyusun rekod anda supaya urusan akhir tahun lebih mudah.',
    },
    points: {
      en: ['Bookkeeping', 'Management accounts', 'Year-end financial statements'],
      ms: ['Simpan kira', 'Akaun pengurusan', 'Penyata kewangan akhir tahun'],
    },
  },
  {
    id: 'company-secretarial',
    title: { en: 'Company Secretarial', ms: 'Kesetiausahaan Syarikat' },
    short: {
      en: 'Statutory records, resolutions and SSM filings kept in order.',
      ms: 'Rekod berkanun, resolusi dan pemfailan SSM yang teratur.',
    },
    body: {
      en: 'We handle the statutory side of running a company so your filings are on time and your records are complete.',
      ms: 'Kami menguruskan keperluan berkanun syarikat supaya pemfailan dibuat tepat pada masanya dan rekod anda lengkap.',
    },
    points: {
      en: ['Statutory registers and records', 'Board and members’ resolutions', 'Annual returns and SSM lodgements'],
      ms: ['Daftar dan rekod berkanun', 'Resolusi lembaga pengarah dan ahli', 'Penyata tahunan dan penyerahan kepada SSM'],
    },
  },
  {
    id: 'business-formation',
    title: { en: 'Company & Business Formation', ms: 'Penubuhan Syarikat & Perniagaan' },
    short: {
      en: 'Register your Sdn Bhd or business with SSM, set up properly from day one.',
      ms: 'Daftar Sdn Bhd atau perniagaan anda dengan SSM, tersusun sejak hari pertama.',
    },
    body: {
      en: 'Starting out? We help you choose the right structure and register it correctly, with your accounts and tax set up from the start.',
      ms: 'Baru bermula? Kami membantu anda memilih struktur yang sesuai dan mendaftarkannya dengan betul, termasuk persediaan akaun dan cukai dari awal.',
    },
    points: {
      en: ['Advice on choosing a business structure', 'Sdn Bhd incorporation', 'Sole proprietorship and partnership registration'],
      ms: ['Nasihat memilih struktur perniagaan', 'Pemerbadanan Sdn Bhd', 'Pendaftaran pemilikan tunggal dan perkongsian'],
    },
  },
  {
    id: 'business-advisory',
    title: { en: 'Corporate Business Advisory', ms: 'Khidmat Nasihat Perniagaan Korporat' },
    short: {
      en: 'Practical advice on structure, growth and financial decisions.',
      ms: 'Nasihat praktikal tentang struktur, pertumbuhan dan keputusan kewangan.',
    },
    body: {
      en: 'Advice grounded in your numbers. We take time to understand your business before we recommend anything.',
      ms: 'Nasihat berdasarkan angka anda. Kami memahami perniagaan anda terlebih dahulu sebelum membuat sebarang cadangan.',
    },
    points: {
      en: ['Business and financial reviews', 'Restructuring and growth planning', 'Guidance on financing and banking documentation'],
      ms: ['Semakan perniagaan dan kewangan', 'Perancangan penstrukturan dan pertumbuhan', 'Panduan berkaitan dokumen pembiayaan dan perbankan'],
    },
  },
];

export const memberships: { abbr: string; name: string }[] = [
  { abbr: 'CTIM', name: 'Chartered Tax Institute of Malaysia' },
  { abbr: 'MIA', name: 'Malaysian Institute of Accountants' },
  { abbr: 'ACA', name: 'Certified Accountant Malaysia' },
  { abbr: 'ICMA', name: 'Institute of Cooperative & Management Accountants' },
  { abbr: 'M.A.T.A', name: 'Malaysian Association of Tax Accountants' },
  { abbr: 'AMCAF', name: 'Association of Malay Chartered Accountants Firms Malaysia' },
];

export const principal = {
  name: 'Dato’ Nik Nor Akman bin Nik Soh',
  honour: 'DIMP',
  role: { en: 'Principal', ms: 'Prinsipal' } as L10n,
  // From company profile 2023. Confirm each before launch (PLAN.md content checklist).
  credentials: {
    en: [
      'Chartered Accountant (Malaysia)',
      'Chartered Accountant (Australia)',
      'Chartered Company Secretary (MAICSA)',
      'Chartered Tax Practitioner',
      'Licensed Tax Agent',
      'Cooperative Auditor',
    ],
    ms: [
      'Akauntan Bertauliah (Malaysia)',
      'Akauntan Bertauliah (Australia)',
      'Setiausaha Syarikat Bertauliah (MAICSA)',
      'Pengamal Cukai Bertauliah',
      'Ejen Cukai Berlesen',
      'Juruaudit Koperasi',
    ],
  } as Record<Lang, string[]>,
};
