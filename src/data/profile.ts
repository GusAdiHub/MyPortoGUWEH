import type { Profile, Project, TechCategory, ExperienceItem } from './types';

export const profile: Profile = {
  name: 'Gus Adi',
  role: {
    id: 'Mahasiswa Informatika & Software Developer',
    en: 'Informatics Student & Software Developer',
  },
  headline: {
    id: 'Saya belajar pengembangan web melalui proyek dan sering menggunakan AI untuk membantu menulis kode.',
    en: 'I’m learning web development through projects and often use AI to help write code.',
  },
  bio: {
    id: [
      'Saya mahasiswa Informatika di INSTIKI dan sedang magang sebagai Web Developer. Lewat proyek, saya belajar bagaimana aplikasi web menerima, mengolah, dan menampilkan data.',
      'Salah satu proyek yang saya kerjakan adalah Nada Komentar, aplikasi pendukung riset sentimen komentar TikTok. Di situ saya belajar menyiapkan komentar untuk dianalisis dan membandingkan hasil dari AI dengan penilaian manual.',
      'Saat mengerjakan fitur, saya sering menggunakan vibe coding. Saya menjelaskan apa yang ingin dibuat, lalu memakai draf kode dari AI sebagai titik awal.',
    ],
    en: [
      'I study Informatics at INSTIKI and am currently a web development intern. Building projects helps me learn how web applications receive, process, and display data.',
      'One project I’ve worked on is Nada Komentar, a tool for researching sentiment in TikTok comments. It’s helped me learn how to prepare comments for analysis and compare AI results with manual annotations.',
      'I often use vibe coding when working on features. I describe what I want to build and use the AI-generated draft as a starting point.',
    ],
  },
  currentlyExploring: [
    {
      title: { id: 'Arsitektur web & Astro', en: 'Web architecture & Astro' },
      description: {
        id: 'Menyusun halaman dari komponen dan memakai JavaScript saat interaksi membutuhkannya.',
        en: 'Structuring pages with components and using JavaScript where interactions need it.',
      },
    },
    {
      title: { id: 'Backend & REST API', en: 'Backend & REST APIs' },
      description: {
        id: 'Mempelajari cara menyusun endpoint dan menghubungkan data dengan antarmuka aplikasi.',
        en: 'Learning how to structure endpoints and connect application data to interfaces.',
      },
    },
    {
      title: { id: 'Machine learning & pemrosesan data', en: 'Machine learning & data processing' },
      description: {
        id: 'Mempelajari bagaimana data disiapkan sebelum dipakai untuk analisis dan pengembangan sistem.',
        en: 'Exploring how data is prepared for analysis and system development.',
      },
    },
  ],
  githubUsername: 'GusAdiHub',
  email: 'gusplet123@gmail.com',
  linkedinUrl: null, // belum dikonfirmasi
  instagramUrl: 'https://www.instagram.com/gusadiwyd/',
  cvUrl: {
    id: null, // belum tersedia
    en: null,
  },
  availabilityStatus: {
    id: 'Sedang magang sebagai Web Developer',
    en: 'Currently a Web Developer Intern',
  },
};

const configuredUsername = import.meta.env.PUBLIC_GITHUB_USERNAME?.trim();
export const githubUsername = configuredUsername && /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(configuredUsername)
  ? configuredUsername
  : profile.githubUsername;
export const githubUrl = `https://github.com/${githubUsername}`;

export const projects: Project[] = [
  {
    slug: 'plagiarism-checker',
    title: 'Plagiarism Checker',
    featured: true,
    category: { id: 'Pemrosesan teks', en: 'Text processing' },
    status: 'in-progress',
    summary: {
      id: 'Aplikasi pendeteksi kemiripan dokumen berbasis algoritma pemrosesan teks untuk mendeteksi indikasi plagiarisme.',
      en: 'Document similarity detection application based on text processing algorithms to detect plagiarism indications.',
    },
    problem: {
      id: 'Pemeriksaan orisinalitas dokumen teks manual membutuhkan waktu lama dan rentan terhadap ketidaktelitian perbandingan kata demi kata.',
      en: 'Manual verification of document originality is time-consuming and prone to inaccuracies in word-by-word comparison.',
    },
    solution: {
      id: 'Mengimplementasikan pipeline text preprocessing (tokenisasi, filtering, stemming) dan pencocokan kesamaan teks untuk menghasilkan skor kemiripan yang terukur.',
      en: 'Implemented a text preprocessing pipeline (tokenization, filtering, stemming) and text similarity matching to produce measurable similarity scores.',
    },
    role: {
      id: 'Developer utama — perancangan alur pemrosesan teks dan antarmuka pengujian.',
      en: 'Lead developer — text processing pipeline design and testing interface.',
    },
    techStack: ['Python', 'Text Mining', 'Algorithms', 'Web'],
    workflow: [
      { id: 'Tokenisasi', en: 'Tokenization' },
      { id: 'Filtering & stemming', en: 'Filtering & stemming' },
      { id: 'Skor kemiripan', en: 'Similarity score' },
    ],
    repoUrl: null, // TODO: konfirmasi URL repo dari pemilik
    demoUrl: null,
  },
  {
    slug: 'sakuku',
    title: 'SakuKu',
    featured: false,
    category: { id: 'Keuangan pribadi', en: 'Personal finance' },
    status: 'in-progress',
    summary: {
      id: 'Aplikasi pencatatan dan pengelolaan keuangan personal yang dirancang untuk pelacakan transaksi harian secara cepat.',
      en: 'Personal financial tracking and management app designed for fast daily expense and income recording.',
    },
    problem: {
      id: 'Pengguna sering kesulitan melacak arus kas harian karena antarmuka pencatatan yang rumit dan lambat.',
      en: 'Users frequently struggle to track daily cash flows due to overly complex and slow logging interfaces.',
    },
    solution: {
      id: 'Menyediakan antarmuka pencatatan transaksi yang ringkas, kategorisasi pengeluaran, serta ringkasan saldo yang jelas.',
      en: 'Provides a streamlined transaction entry interface, expense categorization, and clear balance summaries.',
    },
    role: {
      id: 'Developer — perancangan data flow transaksi dan implementasi UI.',
      en: 'Developer — transaction data flow design and UI implementation.',
    },
    techStack: ['Mobile / Web', 'Database', 'TypeScript'],
    workflow: [
      { id: 'Catat transaksi', en: 'Record a transaction' },
      { id: 'Kelompokkan pengeluaran', en: 'Categorize spending' },
      { id: 'Lihat ringkasan saldo', en: 'Review balance' },
    ],
    repoUrl: null, // TODO: konfirmasi URL repo dari pemilik
    demoUrl: null,
  },
  {
    slug: 'analisis-sentimen',
    title: 'Nada Komentar',
    featured: false,
    category: { id: 'Riset · Analisis sentimen', en: 'Research · Sentiment analysis' },
    summary: {
      id: 'Aplikasi pendukung skripsi untuk menganalisis sentimen komentar publik TikTok dengan model bahasa besar (LLM).',
      en: 'A thesis research tool that uses large language models (LLMs) to analyze sentiment in public TikTok comments.',
    },
    problem: {
      id: 'Riset sentimen membutuhkan alur yang menyimpan teks komentar asli dan bisa diulang untuk membandingkan hasil antar model.',
      en: 'Sentiment research needs a repeatable workflow that preserves original comments and supports comparisons across models.',
    },
    solution: {
      id: 'Praproses mempertahankan emoji, negasi, dan slang yang memengaruhi sentimen. Model mengklasifikasikan komentar ke empat label, lalu hasilnya dapat dievaluasi terhadap anotasi manual dan diekspor sebagai CSV atau JSON.',
      en: 'Preprocessing preserves sentiment-bearing emoji, negation, and slang. The model classifies comments into four labels, and the results can be evaluated against manual annotations and exported as CSV or JSON.',
    },
    techStack: ['Python', 'FastAPI', 'React', '9Router'],
    workflow: [
      { id: 'Kumpulkan komentar publik', en: 'Collect public comments' },
      { id: 'Praproses teks', en: 'Preprocess text' },
      { id: 'Klasifikasi dan evaluasi', en: 'Classify and evaluate' },
    ],
    repoUrl: 'https://github.com/GusAdiHub/Analisis-Sentimen',
    demoUrl: null,
  },
];

export const techCategories: TechCategory[] = [
  {
    key: 'languages',
    title: { id: 'Bahasa pemrograman', en: 'Languages' },
    items: ['TypeScript', 'JavaScript', 'Python'],
  },
  {
    key: 'frontend',
    title: { id: 'Frontend', en: 'Frontend' },
    items: ['Astro', 'Next.js', 'HTML5 & CSS3', 'Tailwind CSS'],
  },
  {
    key: 'backend',
    title: { id: 'Backend & pemrosesan data', en: 'Backend & Processing' },
    items: ['Node.js', 'FastAPI (Python)'],
  },
  {
    key: 'database',
    title: { id: 'Penyimpanan data', en: 'Data storage' },
    items: ['Local Storage / JSON'],
  },
  {
    key: 'tools',
    title: { id: 'Alat pengembangan', en: 'Tools & Environment' },
    items: ['Git & GitHub', 'VS Code', 'Vercel'],
  },
  {
    key: 'infrastructure',
    title: { id: 'Infrastruktur & Self-hosting', en: 'Infrastructure & Self-hosting' },
    items: ['Proxmox VE'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    startDate: '2026-08-03',
    period: 'PRESENT',
    type: 'EXPERIENCE',
    role: {
      id: 'Magang Web Developer',
      en: 'Web Developer Intern',
    },
    institution: 'CV. Maximum Inovasi Solusi',
  },
  {
    startDate: '2024',
    period: 'PRESENT',
    type: 'EDUCATION',
    role: {
      id: 'Mahasiswa S1 Informatika',
      en: 'Undergraduate Informatics Student',
    },
    institution: 'Institut Bisnis dan Teknologi Indonesia (INSTIKI)',
    description: {
      id: 'Fokus studi pada manajemen data dan teknologi.',
      en: 'Focus on data management and technology.',
    },
  },
];
