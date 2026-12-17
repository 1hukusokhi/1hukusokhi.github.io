const translations = {
  id: {
    brandSub: "Jasa Penagihan Secara Hukum",
    navHome: "Beranda",
    navServices: "Layanan",
    navTeam: "Tim Kami",
    navContact: "Kontak",
    marqueeText: "Selamat Datang di Website Penagihan Hukum yang Terpercaya — Ardatama Law Firm | Solusi Legal Pemulihan Piutang UMKM & Korporasi",
    tagline: "ARDATAMA LAW FIRM — COMMERCIAL DEBT RECOVERY & PKPU",
    heroTitle: "Eksekusi Penagihan Piutang Macet Secara Tegas, Terukur, dan Sah Secara Hukum.",
    heroSub: "Kami mendampingi Kreditur dari skala UMKM hingga Korporasi untuk menagih piutang tertunggak melalui somasi resmi, litigasi perdata, hingga permohonan PKPU dan Kepailitan.",
    heroBtn: "Ajukan Evaluasi Piutang",
    galleryTitle: "Dokumentasi & Aktivitas Penanganan Hukum",
    slide1: "1. Audit Dokumen Piutang & Kontrak Komersial",
    slide2: "2. Penerbitan Somasi & Negosiasi Hukum Tegas",
    slide3: "3. Pendampingan Kreditur di Pengadilan Niaga (PKPU)",
    slide4: "4. Proses Verifikasi Tagihan & Rapat Kreditur",
    slide5: "5. Eksekusi & Pemulihan Aset Klien Secara Legal",
    servicesTitle: "Fokus Layanan Penagihan Hukum",
    srv1Title: "1. Penagihan Non-Litigasi & Somasi",
    srv1Desc: "Teguran hukum resmi dan negosiasi terstruktur untuk mendorong debitur melunasi kewajiban tanpa merusak reputasi bisnis Anda.",
    srv2Title: "2. Gugatan Wanprestasi Perdata",
    srv2Desc: "Upaya hukum di Pengadilan Negeri untuk menuntut pelunasan utang beserta ganti rugi dan sita jaminan aset debitur.",
    srv3Title: "3. Permohonan Sidang PKPU",
    srv3Desc: "Mengajukan Penundaan Kewajiban Pembayaran Utang guna menekan debitur menyusun skema pembayaran mengikat di bawah pengawasan hakim.",
    srv4Title: "4. Permohonan Kepailitan",
    srv4Desc: "Pendampingan penuh dalam pengajuan pailit hingga pemberesan harta (boedel pailit) oleh Kurator untuk pemulihan hak kreditur.",
    statVisitors: "Total Kunjungan Website",
    statCases: "Berkas Piutang Dievaluasi",
    statCorporate: "Klien UMKM & Korporasi"
  },
  en: {
    brandSub: "Legal Debt Collection Services",
    navHome: "Home",
    navServices: "Services",
    navTeam: "Our Team",
    navContact: "Contact",
    marqueeText: "Welcome to the Trusted Legal Debt Collection Website — Ardatama Law Firm | Legal Debt Recovery Solutions for SMEs & Corporations",
    tagline: "ARDATAMA LAW FIRM — COMMERCIAL DEBT RECOVERY & INSOLVENCY",
    heroTitle: "Firm, Measured, and Legally Binding Execution of Bad Debt Collection.",
    heroSub: "We represent Creditors from SMEs to Corporations in recovering overdue receivables through formal legal notices, civil litigation, PKPU, and Bankruptcy petitions.",
    heroBtn: "Submit Debt Evaluation",
    galleryTitle: "Legal Practice & Court Representation Gallery",
    slide1: "1. Commercial Contract & Receivable Audit",
    slide2: "2. Formal Legal Notice (Somasi) & Negotiation",
    slide3: "3. Creditor Representation at Commercial Court (PKPU)",
    slide4: "4. Debt Verification & Creditors' Meeting",
    slide5: "5. Legal Asset Recovery & Settlement Execution",
    servicesTitle: "Core Legal Collection Services",
    srv1Title: "1. Non-Litigation & Formal Somasi",
    srv1Desc: "Official legal demand letters and structured negotiations to compel debtors to settle obligations while protecting your corporate reputation.",
    srv2Title: "2. Civil Breach of Contract Lawsuit",
    srv2Desc: "District Court litigation to demand full debt repayment, damages, and conservatory attachment of debtor assets.",
    srv3Title: "3. PKPU Court Petition",
    srv3Desc: "Filing Suspension of Debt Payment Obligations (PKPU) to legally compel debtors into a court-supervised repayment plan.",
    srv4Title: "4. Bankruptcy Petition & Liquidation",
    srv4Desc: "Full legal representation in bankruptcy filings and asset liquidation by the Receiver to maximize creditor recovery.",
    statVisitors: "Total Website Visits",
    statCases: "Receivable Files Evaluated",
    statCorporate: "SME & Corporate Clients"
  }
};

function setLanguage(lang) {
  localStorage.setItem('ardatama_lang', lang);
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  const btnId = document.getElementById('btn-id');
  const btnEn = document.getElementById('btn-en');
  if (btnId && btnEn) {
    btnId.classList.toggle('active', lang === 'id');
    btnEn.classList.toggle('active', lang === 'en');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setLanguage(localStorage.getItem('ardatama_lang') || 'id');

  let currentSlide = 0;
  const track = document.getElementById('slidesTrack');
  if (track) {
    setInterval(() => {
      currentSlide = (currentSlide + 1) % 5;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }, 3500);
  }

  const visitorEl = document.getElementById('visitorCount');
  if (visitorEl) {
    let visits = parseInt(localStorage.getItem('ardatama_visits') || '14820') + 1;
    localStorage.setItem('ardatama_visits', visits);
    visitorEl.textContent = visits.toLocaleString('id-ID');
  }

  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('show'));
  }
});
