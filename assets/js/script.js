
// ------------- DATA DINAMIS ------------- //

// Kategori 1: Languages & Frameworks
const techStack = [
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', name: 'HTML' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg', name: 'CSS' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', name: 'JavaScript' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', name: 'PHP' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg', name: 'Java' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', name: 'React' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', name: 'Flutter' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-plain.svg', name: 'Bootstrap' },
];

// Kategori 2: Tools & AI
const toolsData = [
  { icon: 'https://valet.io/images/software/laragon.png', name: 'Laragon' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg', name: 'Blender' },
  { icon: 'https://upload.wikimedia.org/wikipedia/commons/8/87/Google_Gemini_logo.svg', name: 'Gemini Pro' },
  { icon: 'https://cdn-icons-png.flaticon.com/512/2103/2103633.png', name: 'Antigravity' },
  { icon: 'https://cdn-icons-png.flaticon.com/512/6134/6134346.png', name: 'Sonnet AI' },
  { icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Draw.io_logo.png', name: 'Draw.io' },
  { icon: 'https://orange.biolab.si/images/orange-logo-clean.png', name: 'Orange' },
];


const projectData = [
  {
    img: 'assets/img/osce.png',
    title: 'Ujian OSCE',
    desc: 'Platform simulasi ujian OSCE (Objective Structured Clinical Examination) berbasis web. Membantu mahasiswa kesehatan dalam latihan ujian klinis secara terstruktur.',
    link: 'https://mkrnwn.github.io/ujian_osce/'
  },
  {
    img: 'assets/img/waroenggo.png', // Corrected to user provided file
    title: 'WaroengGO',
    desc: 'Aplikasi mobile pemesanan makanan berbasis Android dengan fitur kategori menu, keranjang, dan manajemen pesanan. Desain modern dengan tema hijau yang segar.',
    link: 'assets/doc/waroenggo.pdf'
  },
  {
    img: 'assets/img/web.jpg',
    title: 'Web COBIT 5',
    desc: 'Website interaktif untuk mengukur mature level framework COBIT 5 dengan chart visual.',
    link: 'assets/doc/Dokumentasi Web COBIT 5.pdf'
  },
  {
    img: 'assets/img/paper.jpg',
    title: 'Paper COBIT 5',
    desc: 'Jurnal penerapan COBIT 5 untuk manajemen TI perpustakaan universitas.',
    link: 'assets/doc/Implementation+of+COBIT+5+Framework+in+IT+Management+at+UNISM+Library.pdf'
  },
  {
    img: 'assets/img/blender.jpeg',
    title: 'Animasi Blender',
    desc: 'Proyek animasi 3D "Solo Traveler" dengan rigging karakter dan environment.',
    link: 'file/animasi-blender.pdf' // Assuming this path exists or will be fixed
  },
  {
    img: 'assets/img/image.png',
    title: 'CRUD App Android',
    desc: 'Aplikasi CRUD sederhana berbasis Android dengan backend PHP & MySQL.',
    link: 'assets/doc/Dokumentasi_Crud_ATM_data_diri.pdf'
  },
];

const certificateData = [
  { img: 'assets/img/1.jpeg', desc: 'Operator Komputer Madya' },
  { img: 'assets/img/2.jpeg', desc: 'Pengantar Mindset Digital' },
  { img: 'assets/img/3.jpeg', desc: 'Korespondensi & Kearsipan' },
  { img: 'assets/img/4.jpeg', desc: 'Dasar AI' },
  { img: 'assets/img/5.jpeg', desc: 'Pemasaran Digital AI' },
  { img: 'assets/img/6.jpeg', desc: 'Aplikasi Chat Wirausaha' },
  { img: 'assets/img/7.png', desc: 'Sertifikat Kompetensi Keahlian' },
];

// ------------- RENDER FUNGSI ------------- //

function createCard(item) {
  const card = document.createElement('div');
  card.className = 'card-common';

  // Random Float Animation Logic
  const durX = 3 + Math.random() * 4; // 3s to 7s
  const durY = 4 + Math.random() * 5; // 4s to 9s
  const delay = Math.random() * -5;   // Negative delay to start mid-animation

  card.style.animation = `floatY ${durY}s ease-in-out infinite ${delay}s, floatX ${durX}s ease-in-out infinite ${delay}s alternate`;

  const img = document.createElement('img');
  img.src = item.icon;
  img.alt = item.name;

  // Fallback for broken images
  img.onerror = function () {
    this.src = 'https://img.icons8.com/ios-filled/100/ffffff/code.png';
  };

  const title = document.createElement('h6');
  title.innerText = item.name;

  card.appendChild(img);
  card.appendChild(title);
  return card;
}

function renderSkills() {
  const container = document.getElementById('all-skills');

  if (container) {
    container.innerHTML = '';
    // Combine both arrays
    const allSkills = [...techStack, ...toolsData];

    allSkills.forEach(item => {
      container.appendChild(createCard(item));
    });
  }
}



function renderProjects() {
  const row = document.getElementById('projects-row');
  // Fallback for direct grid targeting if container ID missing
  const grid = document.querySelector('.project-grid');
  const target = row || grid;

  if (!target) return;
  target.innerHTML = '';

  projectData.forEach(({ img, title, desc, link }) => {
    const card = document.createElement('div');
    card.className = 'project-card';

    card.innerHTML = `
      <img src="${img}" alt="${title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'">
      <div class="project-content">
        <h3>${title}</h3>
        <p>${desc}</p>
        <a href="${link}" class="btn-download" download>View Details</a>
      </div>
    `;
    target.appendChild(card);
  });
}

function renderCertificates() {
  const row = document.getElementById('certificates-row');
  if (!row) return;
  row.innerHTML = '';

  certificateData.forEach(({ img, desc }) => {
    const card = document.createElement('div');
    // Re-use project-card class for identical styling
    card.className = 'project-card';

    card.innerHTML = `
      <img src="${img}" alt="${desc}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=Sertifikat'">
      <div class="project-content">
        <h3>Sertifikat</h3>
        <p>${desc}</p>
      </div>
    `;
    row.appendChild(card);
  });
}

// ------------- INISIALISASI SAAT DOM SIAP ------------- //
document.addEventListener('DOMContentLoaded', () => {
  renderSkills();
  renderProjects();
  renderCertificates();

  if (typeof AOS !== 'undefined') {
    AOS.init({ once: true, duration: 800 });
  }

  if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({ distance: '50px', duration: 800, easing: 'ease-out', reset: false });
    sr.reveal('.reveal');
  }

});
