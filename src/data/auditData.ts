import { AuditParameter, VendorFinding, ActionPlanItem, AuditKPIs } from '../types';

export const AUDIT_KPIS: AuditKPIs = {
  totalParameters: 22,
  goodCount: 16,
  satisfactoryCount: 5,
  weakCount: 1,
  complianceRate: 95.5,
  rkplhSampleSize: 29,
  rkplhMismatchRate: 10,
  rk3lHighRiskSampleSize: 42,
  rk3lMismatchRate: 55,
};

export const AUDIT_PARAMETERS: AuditParameter[] = [
  {
    id: 1,
    itemCode: 'ITEM-01',
    name: 'Direct Appointment Approval (DA)',
    subDomain: 'Direct Selection & Appointment',
    status: 'GOOD',
    description: 'Persetujuan Penunjukan Langsung sesuai kewenangan matrik persetujuan dan pertimbangan kepemilikan sole agent / spesifikasi unik.',
    keyFindings: ['Prosedur persetujuan berjalan memadai', 'Temuan draf IM minor sebelumnya telah ditindaklanjuti'],
    recommendations: ['Pertahankan transparansi dokumentasi justifikasi teknis'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 2,
    itemCode: 'ITEM-02',
    name: 'Direct Selection Approval (DS)',
    subDomain: 'Direct Selection & Appointment',
    status: 'GOOD',
    description: 'Proses Pemilihan Langsung minimal 2-3 kualifikasi penyedia jasa terverifikasi.',
    keyFindings: ['Persetujuan berjenjang berjalan efisien', 'Tidak ditemukan bypass persetujuan'],
    recommendations: ['Integrasikan pembaruan kuotasi otomatis via iSourcing'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 3,
    itemCode: 'ITEM-03',
    name: 'Tender Process & Evaluation',
    subDomain: 'Sourcing & Tender',
    status: 'GOOD',
    description: 'Kepatuhan pelaksanaan Tender terbuka maupun terbatas sesuai SOP Pengadaan.',
    keyFindings: ['Evaluasi teknis dan komersial dilakukan terpisah secara fair', 'Dokumentasi BA Tender lengkap'],
    recommendations: ['Lanjutkan otomatisasi pembukaan penawaran harga di e-Procurement'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 4,
    itemCode: 'ITEM-04',
    name: 'Surrogate Approval & Procedure',
    subDomain: 'Contract & Surrogate Governance',
    status: 'GOOD',
    description: 'Penggunaan Surat Kuasa / Surrogate Approval pada saat pejabat berwenang tidak di tempat.',
    keyFindings: ['Surrogate aktif hanya untuk periode terbatas', 'Temuan keterlambatan pembaruan surat kuasa semester lalu telah ditutup (Closed)'],
    recommendations: ['Terapkan pendelegasian wewenang berbasis sistem SAP secara otomatis'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 5,
    itemCode: 'ITEM-05',
    name: 'Cost Saving Verification & Realization',
    subDomain: 'Cost Management & Savings',
    status: 'GOOD',
    description: 'Validasi metode perhitungan hemat biaya (Cost Saving) terhadap OE (Owner Estimate) dan histori transaksi.',
    keyFindings: ['Realisasi cost saving terverifikasi oleh Finance Governance', 'Metodologi perhitungan konsisten'],
    recommendations: ['Publikasikan KPI Cost Saving bulanan untuk transparansi unit kerja'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 6,
    itemCode: 'ITEM-06',
    name: 'Commercial Negotiation Protocol',
    subDomain: 'Sourcing & Tender',
    status: 'SATISFACTORY',
    description: 'Pelaksanaan negosiasi komersial berjenjang dan berita acara hasil negosiasi.',
    keyFindings: ['Berita acara negosiasi terlampir pada 98% paket pengadaan', 'Terdapat kelambatan upload risalah pada 2 paket pengadaan'],
    recommendations: ['Wajibkan uplot risalah negosiasi sebelum rilis Purchase Order'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 7,
    itemCode: 'ITEM-07',
    name: 'Vendor Master Data Registration (SIPM)',
    subDomain: 'Vendor Legality & Licensing',
    status: 'SATISFACTORY',
    description: 'Kelengkapan dan keaktifan registrasi vendor dalam portal SIPM (Sinarmas Integrated Procurement Management).',
    keyFindings: ['Registrasi awal berjalan baik', 'Perlu sinkronisasi data NIB dan pembaruan berkala dari vendor'],
    recommendations: [' Lakukan rekonsiliasi berkala Vendor Master Data setiap 6 bulan'],
    followUpStatus: 'IN_PROGRESS',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 8,
    itemCode: 'ITEM-08',
    name: 'Operational Agreement (OA) Governance',
    subDomain: 'Contract & Surrogate Governance',
    status: 'SATISFACTORY',
    description: 'Penerbitan Operational Agreement (OA) berjangka panjang beserta jaminan pelaksanaan.',
    keyFindings: ['Masa berlaku OA termonitor', 'Kelengkapan adendum tepat waktu'],
    recommendations: ['Gunakan reminder otomatis 60 hari sebelum OA habis masa berlaku'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 9,
    itemCode: 'ITEM-09',
    name: 'Purchase Order (PO) Release Governance',
    subDomain: 'Contract & Surrogate Governance',
    status: 'SATISFACTORY',
    description: 'Kepatuhan penerbitan PO sebelum eksekusi pekerjaan di lapangan.',
    keyFindings: ['Rilis PO telah melewati approval hirarki tepat', 'Minor temuan pekerjaan mendahului PO telah terselesaikan'],
    recommendations: ['Kunci rilis PO jika dokumen perizinan vendor expired di sistem SAP'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 10,
    itemCode: 'ITEM-10',
    name: 'Sole Agent & OEM Verification',
    subDomain: 'Vendor Legality & Licensing',
    status: 'SATISFACTORY',
    description: 'Keabsahan surat penunjukan Distributor Tunggal / Sole Agent dari Prinsipal / OEM.',
    keyFindings: ['Mayoritas agen memiliki penunjukan valid', 'Ketiadaan surat sole agent pada 1 paket telah disusulkan (Closed)'],
    recommendations: ['Validasi tanggal kedaluwarsa surat keagenan langsung ke prinsipal'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 11,
    itemCode: 'ITEM-11',
    name: 'Justification Memo (IM) Documentation',
    subDomain: 'Direct Selection & Appointment',
    status: 'SATISFACTORY',
    description: 'Kelengkapan Internal Memo (IM) justifikasi pengadaan khusus dan persetujuan manajemen.',
    keyFindings: ['Draf dan persetujuan IM tersimpan dalam arsip digital', 'Penomoran IM sudah terstandarisasi'],
    recommendations: ['Pertahankan repositori IM terpusat'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 12,
    itemCode: 'ITEM-12',
    name: 'Price Benchmark & Market Estimation',
    subDomain: 'Cost Management & Savings',
    status: 'GOOD',
    description: 'Akurasi penetapan HPS / OE berdasarkan harga pasar terkini dan indeks komoditas.',
    keyFindings: ['Penyusunan OE menggunakan database harga historis dan indeks komoditas terkini'],
    recommendations: ['Perbarui database harga pasar secara kuartalan'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 13,
    itemCode: 'ITEM-13',
    name: 'Technical Evaluation Consistency',
    subDomain: 'Sourcing & Tender',
    status: 'GOOD',
    description: 'Kesesuaian kriteria evaluasi teknis yang ditetapkan di awal dengan hasil penilaian evaluasi.',
    keyFindings: ['Tim evaluasi teknis independen dan konsisten terhadap dokumen KAK/TOR'],
    recommendations: ['Standardisasi template scoring teknis per jenis kategori pengadaan'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 14,
    itemCode: 'ITEM-14',
    name: 'Contract Expiry & Extension Governance',
    subDomain: 'Contract & Surrogate Governance',
    status: 'SATISFACTORY',
    description: 'Pengelolaan adendum dan perpanjangan kontrak sebelum berakhirnya masa perjanjian.',
    keyFindings: ['Proses perpanjangan diajukan rata-rata 30 hari sebelum kontrak berakhir'],
    recommendations: ['Percepat proses peninjauan Legal untuk menghindari jeda kontrak'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 15,
    itemCode: 'ITEM-15',
    name: 'Vendor Performance Evaluation (VPE)',
    subDomain: 'Vendor Legality & Licensing',
    status: 'SATISFACTORY',
    description: 'Penilaian kinerja penyedia jasa semesteran oleh Pengawas Pekerjaan & User.',
    keyFindings: ['VPE terisi untuk 92% vendor aktif', 'Hasil VPE dijadikan dasar pertimbangan undang tender'],
    recommendations: ['Wajibkan VPE 100% sebagai prasyarat pembayaran termin akhir'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 16,
    itemCode: 'ITEM-16',
    name: 'Sanction & Blacklist Compliance Check',
    subDomain: 'Vendor Legality & Licensing',
    status: 'GOOD',
    description: 'Pemeriksaan status sanksi internal dan daftar hitam (blacklist) grup usaha.',
    keyFindings: ['Sistem iSourcing otomatis memblokir vendor terdaftar sanksi'],
    recommendations: ['Integrasikan daftar sanksi eksternal Kementerian ESDM/Kemenkeu'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 17,
    itemCode: 'ITEM-17',
    name: 'Conflict of Interest & Ethics Declaration',
    subDomain: 'Contract & Surrogate Governance',
    status: 'GOOD',
    description: 'Penandatanganan Pakta Integritas dan Deklarasi Bebas Benturan Kepentingan.',
    keyFindings: ['Seluruh panitia pengadaan dan vendor telah menandatangani pakta integritas digital'],
    recommendations: ['Audit berkala kepemilikan saham lintas penyedia jasa'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 18,
    itemCode: 'ITEM-18',
    name: 'Invoice & Milestone Verification Mapping',
    subDomain: 'Cost Management & Savings',
    status: 'SATISFACTORY',
    description: 'Verifikasi kelengkapan dokumen pendukung invoice (BAST, Time sheet, Laporan Pekerjaan).',
    keyFindings: ['Proses 3-way matching di Finance berjalan ketat'],
    recommendations: ['Gunakan e-Invoicing untuk mempercepat proses matching'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 19,
    itemCode: 'ITEM-19',
    name: 'Emergency Procurement Protocol',
    subDomain: 'Direct Selection & Appointment',
    status: 'GOOD',
    description: 'Tata cara pengadaan darurat (Unplanned Downtime/Operational Hazards) dan ratifikasi pasca-kejadian.',
    keyFindings: ['Pengadaan darurat disetujui sesuai wewenang khusus dan diratifikasi max 14 hari'],
    recommendations: ['Tetapkan kriteria darurat yang lebih spesifik'],
    followUpStatus: 'CLOSED',
    lastAuditStatus: 'GOOD'
  },
  {
    id: 20,
    itemCode: 'ITEM-20',
    name: 'Business Permit & Legality Document',
    subDomain: 'Vendor Legality & Licensing',
    status: 'WEAK',
    populationSize: 320,
    sampleSize: 71,
    findingRate: 'RKPLH 10% & RK3L 55%',
    description: 'Kepatuhan kelengkapan dokumen legalitas usaha (NIB, KBLI, SBUJK, IUJP) terhadap spesifikasi riil pekerjaan di lapangan. Parameter ini merupakan TEMUAN BERULANG dari semester sebelumnya.',
    keyFindings: [
      '20.A (RKPLH): Dari 29 sampel (9% populasi), ditemukan 3 pengadaan (10%) dengan izin usaha yang tidak sesuai (KBLI pada NIB tidak mencakup riil pekerjaan). Contoh: PT Lintech Duta Pratama dan PT Cahaya Anugrah Sarana Catering.',
      '20.B (RK3L - Pekerjaan Berisiko Tinggi A & B1): Dari 42 sampel (12% populasi), ditemukan 21 pengadaan (55%) jenis pekerjaan tidak sesuai dokumen perizinan penyedia jasa.',
      'Ditemukan penyedia jasa mengeksekusi pekerjaan tanpa izin khusus penunjang seperti SBUJK (CV Bukit Harta Agung) atau IUJP pertambangan yang relevan.'
    ],
    recommendations: [
      'Disiplin validasi KBLI oleh Category Specialist (CS) sebelum proses sourcing dimulai.',
      'SIPM melakukan pembinaan dan pendampingan vendor untuk pembaruan legalitas KBLI 2025.',
      'Pembersihan khusus kasus SBUJK CV Bukit Harta Agung dan update legalitas akibat perubahan nama PT Cahaya Anugrah Sarana Catering.',
      'Digitalisasi validasi otomatis KBLI dan perizinan di iSourcing & SAP untuk memblokir rilis PO/OA jika izin tidak sesuai.'
    ],
    followUpStatus: 'OPEN',
    lastAuditStatus: 'WEAK'
  },
  {
    id: 21,
    itemCode: 'ITEM-21',
    name: 'Environmental Compliance Document (RKPLH)',
    subDomain: 'QHSE & Compliance (RK3L/RKPLH)',
    status: 'SATISFACTORY',
    sampleSize: 29,
    description: 'Pemeriksaan kelengkapan Rencana Kelola Pengelolaan Lingkungan Hidup (RKPLH) dalam pengadaan operasional tambang.',
    keyFindings: ['90% vendor RKPLH memiliki dokumen lingkungan memadai', '10% sampel memiliki isu ketidaksesuaian KBLI perizinan lingkungan'],
    recommendations: ['Harmonisasi standar RKPLH dengan izin usaha NIB vendor'],
    followUpStatus: 'IN_PROGRESS',
    lastAuditStatus: 'SATISFACTORY'
  },
  {
    id: 22,
    itemCode: 'ITEM-22',
    name: 'Occupational Health & Safety (RK3L)',
    subDomain: 'QHSE & Compliance (RK3L/RKPLH)',
    status: 'SATISFACTORY',
    sampleSize: 42,
    description: 'Pemeriksaan Rencana K3 Lingkungan Kerja pada Pekerjaan Berisiko Tinggi (Kategori A & B1).',
    keyFindings: ['Prosedur HSE Induction berjalan baik di lapangan', 'Namun 55% vendor berisiko tinggi belum ditopang perizinan teknis (SBUJK/IUJP) yang tepat'],
    recommendations: ['Wajibkan verifikasi tim K3 / Safety sebelum rilis pemenang tender risiko tinggi'],
    followUpStatus: 'IN_PROGRESS',
    lastAuditStatus: 'SATISFACTORY'
  }
];

export const VENDOR_FINDINGS_ITEM20: VendorFinding[] = [
  {
    id: 'FIND-001',
    vendorName: 'PT Lintech Duta Pratama',
    auditSection: '20.A (RKPLH)',
    riskLevel: 'STANDARD_RKPLH',
    registeredKbli: 'KBLI 4659 (Perdagangan Besar Mesin/Peralatan Lainnya)',
    actualWorkScope: 'Jasa Konstruksi Spesialis & Maintenance Alat Berat Lapangan Tambang',
    issueDescription: 'Mengeksekusi pekerjaan fisik/maintenance teknis di luar bidang cakupan KBLI perdagangan pada NIB terdaftar.',
    missingLicenses: ['SBUJK (Sertifikat Badan Usaha Jasa Konstruksi)', 'KBLI Jasa Reparasi Mesin/Konstruksi'],
    recommendedAction: 'Instruksikan vendor memperbarui NIB ke KBLI Konstruksi/Maintenance dan melampirkan SBUJK aktif.',
    vendorStatus: 'PERMIT_MISMATCH',
    responsibleParty: 'Category Specialist Heavy Equipment & SIPM Team'
  },
  {
    id: 'FIND-002',
    vendorName: 'PT Cahaya Anugrah Sarana Catering',
    auditSection: '20.A (RKPLH)',
    riskLevel: 'STANDARD_RKPLH',
    registeredKbli: 'KBLI 56210 (Jasa Boga Untuk Suatu Peristiwa Tertentu / Event)',
    actualWorkScope: 'Penyediaan Konsumsi Industrial Mess & Operasional Tambang Harian (Industrial Catering)',
    issueDescription: 'Pekerjaan catering harian tambang disamakan dengan event catering. Terdapat juga perubahan nama badan usaha yang belum dituntaskan pembaruan registrasi legalitasnya di SIPM.',
    missingLicenses: ['KBLI 56290 (Jasa Boga Industri/Mess)', 'Sertifikat Laik Higiene Sanitasi Jasa Boga Industri', 'Update Legalitas Perubahan Nama PT'],
    recommendedAction: 'Segera selesaikan pembaruan NIB ke KBLI Catering Industri, sertifikat higiene sanitasi, dan legalitas perubahan nama.',
    vendorStatus: 'NAME_CHANGE_PENDING',
    responsibleParty: 'Category Specialist Site Services & SIPM Team'
  },
  {
    id: 'FIND-003',
    vendorName: 'CV Bukit Harta Agung',
    auditSection: '20.B (RK3L)',
    riskLevel: 'HIGH_RISK_A',
    registeredKbli: 'KBLI 41019 (Konstruksi Gedung Lainnya)',
    actualWorkScope: 'Pekerjaan Konstruksi Sipil High-Risk A (Infrastruktur Jalan Tambang & Jembatan Sub-Surface)',
    issueDescription: 'Vendor melakukan pekerjaan sipil tambang risiko tinggi A tanpa melampirkan SBUJK (Sertifikat Badan Usaha Jasa Konstruksi) yang relevan.',
    missingLicenses: ['SBUJK aktif bidang Pekerjaan Sipil Pertambangan', 'IUJP Penunjang Konstruksi Tambang'],
    recommendedAction: 'Tangguhkan penunjukan pekerjaan risiko tinggi hingga SBUJK dikirimkan dan diverifikasi oleh Tim Legal/CS.',
    vendorStatus: 'MISSING_LICENSE',
    responsibleParty: 'Category Specialist Infrastructure & Safety Team'
  },
  {
    id: 'FIND-004',
    vendorName: 'Sample Vendor Group 20.B (Kategori High Risk A & B1 - 21 Pengadaan)',
    auditSection: '20.B (RK3L)',
    riskLevel: 'HIGH_RISK_B1',
    registeredKbli: 'KBLI Umum / Perdagangan / Jasa Umum',
    actualWorkScope: 'Pekerjaan Pengangkatan Berat (Lifting), Kelistrikan Tegangan Tinggi, & Penggalian Berisiko Tinggi',
    issueDescription: '55% dari 42 sampel pekerjaan berisiko tinggi (A & B1) tidak didukung perizinan teknis khusus penunjang keselamatan kerja (IUJP / SBUJK / Izin Khusus K3).',
    missingLicenses: ['SBUJK Spesialis', 'IUJP (Izin Usaha Jasa Pertambangan)', 'Sertifikasi K3 Kemenaker/ESDM'],
    recommendedAction: 'Terapkan hard-lock di SAP/iSourcing: PO pekerjaan Risiko Tinggi tidak dapat rilis tanpa validasi IUJP/SBUJK.',
    vendorStatus: 'REMEDIATION_IN_PROGRESS',
    responsibleParty: 'VP Procurement Ops & Head of SIPM'
  }
];

export const ACTION_PLAN_ITEMS: ActionPlanItem[] = [
  {
    id: 'ACT-01',
    pillarNumber: 1,
    title: 'Disiplin Validasi KBLI Sebelum Sourcing',
    category: 'PRE_SOURCING',
    targetAudience: 'Category Specialist (CS) & SIPM Team',
    description: 'Category Specialist wajib memeriksa kesesuaian KBLI vendor terhadap KBLI 2025 dan scope pekerjaan sebelum memulai tender / pemilihan langsung. Tim SIPM mendampingi vendor dalam pembinaan perizinan.',
    owner: 'Head of Sourcing & Category Management',
    deadline: '2025-09-30',
    progress: 40,
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    deliverables: [
      'Checklist Validasi KBLI sebelum Rilis RFP/RFQ',
      'Sosialisasi Standar KBLI 2025 untuk Vendor Aktif',
      'SLA Verifikasi KBLI max 24 jam oleh SIPM'
    ]
  },
  {
    id: 'ACT-02',
    pillarNumber: 2,
    title: 'Pembersihan Legalitas Vendor Kasus Khusus',
    category: 'VENDOR_CLEANUP',
    targetAudience: 'SIPM & Vendor Relations Team',
    description: 'Penyelesaian perbaikan dokumen perizinan vendor temuan audit, termasuk penerimaan SBUJK CV Bukit Harta Agung, pembaruan legalitas nama PT Cahaya Anugrah Sarana Catering, dan KBLI PT Lintech Duta Pratama.',
    owner: 'SIPM & Vendor Compliance Lead',
    deadline: '2025-08-31',
    progress: 65,
    priority: 'CRITICAL',
    status: 'IN_PROGRESS',
    deliverables: [
      'Penyelesaian SBUJK CV Bukit Harta Agung',
      'Pembaruan Akta & NIB PT Cahaya Anugrah Sarana Catering',
      'Revisi NIB & KBLI PT Lintech Duta Pratama'
    ]
  },
  {
    id: 'ACT-03',
    pillarNumber: 3,
    title: 'Digitalisasi & Integrasi Fitur Validasi Otomatis (iSourcing & SAP)',
    category: 'DIGITALIZATION',
    targetAudience: 'IT Procurement Systems & SAP Architecture',
    description: 'Realisasi integrasi fitur validasi otomatis KBLI dan dokumen perizinan pada sistem iSourcing & SAP. Sistem secara otomatis memblokir (hard-block) penerbitan PO / OA jika perizinan vendor tidak memadai atau kedaluwarsa.',
    owner: 'Head of Procurement IT & Digital Transformation',
    deadline: '2025-11-15',
    progress: 25,
    priority: 'CRITICAL',
    status: 'IN_PROGRESS',
    deliverables: [
      'Fitur Matching KBLI vs Material/Service Group di iSourcing',
      'Hard-block Validation Gate pada Rilis PO di SAP',
      'Dashboard Warning Expiry Perizinan Vendor (60 hari sebelum expired)'
    ]
  },
  {
    id: 'ACT-04',
    pillarNumber: 4,
    title: 'Audit Berkala SIPM & Rekonsiliasi Vendor Master Data',
    category: 'SIPM_AUDIT',
    targetAudience: 'Governance & Compliance Procurement Team',
    description: 'Pelaksanaan pemantauan dan rekonsiliasi berkala dokumen legalitas vendor setiap 6 bulan sekali guna memastikan seluruh Vendor Master Data aktif, terverifikasi, dan patuh hukum.',
    owner: 'Governance & Compliance Procurement Lead',
    deadline: '2025-12-31',
    progress: 10,
    priority: 'MEDIUM',
    status: 'NOT_STARTED',
    deliverables: [
      'SOP Rekonsiliasi Vendor Master Data Semesteran',
      'Laporan Hasil Audit Legalitas Vendor Master Data H1 2026',
      'Penetapan Status Freeze Vendor Non-Aktif/Non-Compliant'
    ]
  }
];
