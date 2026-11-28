// Tambah proyek baru: salin satu objek, tempel di bawahnya, lalu ubah isinya.
// kode = link repo (isi HANYA jika repo Public) · demo = link demo/video/prototipe
import recycloImg from '../assets/recyclo.png';
import spkMalioboroImg from '../assets/spk-malioboro.jpg';
import spkAhpImg from '../assets/spk-ahp.png';
import tiketPesawatImg from '../assets/tiket-pesawat.jpg';

const RECYCLO_FIGMA = 'https://www.figma.com/design/cHqyCzGQclDlv2OQLRGqgO/RECYCLO-APP?node-id=0-1&t=XByJyTexa4glzVtb-1';

export const projects = [
  {
    title: 'JobPortal – Fullstack Job Posting Application',
    category: 'Web',
    periode: 'November 2026',
    points: [
      'Developed a job portal with three user roles (job seekers, companies, and admin) using role-based access control via middleware and policies.',
      'Built features including job search & filtering, job application with private CV PDF upload (only downloadable by the company that posted the job), and email notification of application status.',
    ],
    tech: ['Laravel', 'PHP', 'MySQL', 'Blade', 'Tailwind CSS', 'Alpine.js'],
    kode: '',
    demo: '',
  },
  {
    title: 'Document Management & Search Dashboard – Salatiga City Education Office (Thesis)',
    category: 'Web',
    periode: 'Feb 2026 – Aug 2026',
    points: [
      'Developed a web-based document management dashboard with per-department role-based login, document upload with metadata, and search with document type filtering.',
      'Implemented automatic indexing using TF-IDF on every uploaded document, enabling full-text content-based search.',
      'Tested using Black Box Testing and User Acceptance Testing with office staff, achieving a 97.73% feasibility rating.',
    ],
    tags: ['Thesis', 'Private project'],
    tech: ['Python', 'Flask', 'React', 'Tailwind CSS', 'MySQL'],
    kode: '',
    demo: '',
  },
  {
    title: 'Digital Guest Book Application – Salatiga City Education Office (Internship)',
    category: 'Web',
    periode: 'Jul 2025 – Aug 2025',
    points: [
      'Developed a digital guest book application to record visitor data at the Salatiga City Education Office.',
      'Built guest recording and management features as part of the ICT internship program.',
    ],
    tags: ['Internship', 'Private project'],
    tech: [],
    kode: '',
    demo: '',
  },
  {
    title: 'Mobile Airline Ticket Booking Application',
    category: 'Mobile',
    periode: 'Mar 2025 – Jun 2025',
    points: [
      'Developed a mobile ticket booking application using Flutter.',
      'Key features: flight search, ticket details, booking, and transaction history.',
      'Performed performance and compatibility testing through Android Emulator.',
    ],
    tech: ['Flutter'],
    kode: 'https://github.com/DimasWahyu17/Delka-Air',
    demo: '',
    images: [{ src: tiketPesawatImg, label: 'DELKA AIR App View' }],
  },
  {
    title: 'Transportation Decision Support System (AHP Method)',
    category: 'Web',
    periode: 'Sep 2024 – Jan 2025',
    points: [
      'Developed a web-based decision support system (DSS) to help users choose the best transportation mode using the AHP (Analytic Hierarchy Process) method.',
      'Used Flask as backend and React (JSX) as frontend.',
      'Implemented AHP calculation logic for criterion-based and weighted decision-making.',
    ],
    tech: ['Flask', 'React', 'RESTful API'],
    kode: 'https://github.com/DimasWahyu17/spk_ahp_malioboro_transport',
    demo: '',
    images: [
      { src: spkMalioboroImg, label: 'Malioboro Transport Homepage' },
      { src: spkAhpImg, label: 'AHP Calculation Results' },
    ],
  },
  {
    title: 'UI/UX Design – Recyclo Waste Recycling App',
    category: 'UI/UX',
    periode: 'Mar 2024 – May 2024',
    points: [
      'Designed the user interface for the "Recyclo" educational app using Figma.',
      'Focused on intuitive navigation, visually appealing design, and user-friendly information delivery.',
      'Created wireframes, interactive prototypes, and an eco-themed color scheme.',
    ],
    tech: ['Figma'],
    kode: '',
    demo: RECYCLO_FIGMA,
    fit: 'contain',
    images: [{ src: recycloImg, label: 'Recyclo Mobile Mockup' }],
  },
];
