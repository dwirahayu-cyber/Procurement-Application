import React from 'react';
import { Download, Printer, ShieldCheck, CheckCircle2, AlertTriangle, FileText, Building2 } from 'lucide-react';

interface AuditReportViewerProps {
  onPrintReport: () => void;
}

export const AuditReportViewer: React.FC<AuditReportViewerProps> = ({ onPrintReport }) => {
  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="bg-white border-2 border-slate-900 p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs font-mono font-bold text-slate-900">
          <FileText className="w-4 h-4 text-blue-600" />
          <span>Dokumen Memorandum Resmi Audit Internal Pengadaan SMM Semester II 2025</span>
        </div>
        <button
          onClick={onPrintReport}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5 border border-slate-900 shadow-sm"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak / Export PDF Memorandum</span>
        </button>
      </div>

      {/* Official Memorandum Document Box */}
      <div className="bg-white text-slate-900 p-8 md:p-12 shadow-2xl border-2 border-slate-900 max-w-4xl mx-auto font-sans leading-relaxed print:p-0 print:shadow-none print:border-none print:bg-transparent">
        {/* Memo Header */}
        <div className="border-b-2 border-slate-900 pb-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-2xl font-black uppercase tracking-widest text-slate-950">Sinarmas Mining</h1>
              <p className="text-xs text-slate-600 font-mono font-bold uppercase tracking-wider">Governance &amp; Compliance Procurement Operations</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-mono font-black bg-slate-900 text-white px-2.5 py-1 border border-slate-900 uppercase tracking-widest">
                INTERNAL AUDIT REPORT
              </span>
              <p className="text-[11px] text-slate-600 font-mono font-bold mt-1.5">Ref: SMM/AUD/PROC/2025/H2</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs border-t border-slate-200 pt-4 font-sans">
            <div>
              <span className="font-mono text-[10px] text-slate-500 uppercase block font-bold">Kepada:</span>
              <span className="text-slate-900 font-black">VP of Corporate Procurement &amp; Chief of Procurement Operations</span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-slate-500 uppercase block font-bold">Dari:</span>
              <span className="text-slate-900 font-black">Governance &amp; Compliance Procurement Team</span>
            </div>
            <div className="md:col-span-2 pt-2 border-t border-slate-200">
              <span className="font-mono text-[10px] text-slate-500 uppercase block font-bold">Perihal:</span>
              <span className="text-slate-950 font-black text-sm uppercase tracking-wide">Laporan Hasil Audit Internal Pengadaan – Semester II 2025</span>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <section className="mb-8">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3 font-mono">
            Executive Summary
          </h2>
          <p className="text-xs text-slate-800 leading-relaxed text-justify">
            Laporan ini menyajikan hasil asesmen internal pengadaan Semester II 2025. Dari 22 parameter yang dievaluasi, 21 parameter dinilai &quot;Good&quot; atau &quot;Satisfactory&quot;, menunjukkan lingkungan kendali yang memadai. Namun, terdapat satu parameter berkategori &quot;Weak&quot;, yaitu <em>Business Permit &amp; Legality Document</em>, yang merupakan temuan berulang. Langkah korektif dan preventif segera diperlukan untuk memitigasi risiko hukum dan kepatuhan bagi kelangsungan bisnis Sinarmas Mining.
          </p>
        </section>

        {/* Key Highlights */}
        <section className="mb-8">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3 font-mono">
            Key Highlights
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-xs text-slate-800">
            <li className="leading-relaxed">
              <strong>Dominasi Performa Positif:</strong> Sebanyak 21 dari 22 parameter kendali internal berada di zona aman (&quot;Good&quot; atau &quot;Satisfactory&quot;). Parameter utama seperti <em>Surrogate, Cost Saving, Direct Appointment, Direct Selection</em>, dan <em>Tender</em> berhasil dikelola dengan baik dan temuan sebelumnya telah dinyatakan <strong>Closed</strong>.
            </li>
            <li className="leading-relaxed">
              <strong>Kelemahan Berulang pada Legalitas Vendor:</strong> Kepatuhan aspek <em>Business Permit &amp; Legality Document</em> konsisten dikategori &quot;Weak&quot; sejak beberapa semester lalu. Masih ditemukan ketidaksesuaian KBLI vendor dengan riil pekerjaan di lapangan pada 10% sampel RKPLH dan 55% sampel risiko tinggi RK3L <em>[ASSUMPTION: Klasifikasi risiko pekerjaan didasarkan pada standar RKPLH dan RK3L internal perusahaan]</em>.
            </li>
            <li className="leading-relaxed">
              <strong>Urgensi Sistem Validasi Otomatis:</strong> Rekomendasi ditekankan pada digitalisasi kontrol kepatuhan melalui sistem iSourcing dan SAP untuk mencegah kesalahan input manual serta penerbitan PO/OA pada vendor yang tidak berizin memadai.
            </li>
          </ol>
        </section>

        {/* Audit Results & Audit Category */}
        <section className="mb-8">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3 font-mono">
            Audit Results &amp; Audit Category
          </h2>

          <div className="space-y-4 text-xs text-slate-800">
            <div className="bg-rose-50 border-l-4 border-rose-600 p-4 border border-rose-200">
              <h3 className="font-mono font-black text-rose-900 uppercase tracking-wide text-xs">
                Kategori WEAK (High Priority):
              </h3>
              <div className="mt-2 space-y-2">
                <p className="font-bold text-slate-900">Item 20: Business Permit &amp; Legality Document</p>
                <ul className="list-disc pl-5 space-y-1 text-slate-800">
                  <li>
                    <strong>20.A (RKPLH):</strong> Dari 29 sampel (9% populasi), ditemukan 3 pengadaan (10%) dengan izin usaha yang tidak sesuai. Contoh: PT Lintech Duta Pratama dan PT Cahaya Anugrah Sarana Catering mengeksekusi pekerjaan di luar kode KBLI yang terdaftar pada NIB.
                  </li>
                  <li>
                    <strong>20.B (RK3L - Pekerjaan Berisiko Tinggi A &amp; B1):</strong> Dari 42 sampel (12% populasi), ditemukan 21 pengadaan (55%) di mana jenis pekerjaan tidak sesuai dengan dokumen perizinan penyedia jasa. Temuan mencakup penyedia jasa tanpa perizinan penunjang khusus seperti SBUJK atau IUJP yang relevan.
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 border border-emerald-200">
              <h3 className="font-mono font-black text-emerald-900 uppercase tracking-wide text-xs">
                Kategori GOOD / SATISFACTORY:
              </h3>
              <p className="mt-1 leading-relaxed">
                <strong>Proses Sourcing (Tender, DS, DA, Surrogate):</strong> Berjalan sesuai dengan prosedur persetujuan internal. Seluruh kekurangan administratif minor (seperti draf IM atau ketiadaan surat <em>sole agent</em>) telah ditindaklanjuti secara disiplin oleh tim operasional (<strong>Closed</strong>).
              </p>
            </div>
          </div>
        </section>

        {/* Follow-up (Required Actions) */}
        <section className="mb-8">
          <h2 className="text-xs font-black uppercase tracking-widest text-slate-900 border-b-2 border-slate-900 pb-1 mb-3 font-mono">
            Follow-up (Required Actions)
          </h2>
          <p className="text-xs text-slate-700 mb-3">
            Guna menegakkan tata kelola pengadaan yang kokoh dan bebas dari paparan risiko hukum, manajemen wajib menjalankan tindakan korektif berikut:
          </p>

          <ol className="list-decimal pl-5 space-y-2.5 text-xs text-slate-800">
            <li className="leading-relaxed">
              <strong>Disiplin Validasi Sebelum Sourcing:</strong> Category Specialist (CS) wajib memeriksa kesesuaian KBLI vendor sebelum memulai proses <em>sourcing</em>. Tim SIPM harus mendampingi pembinaan vendor agar segera memperbarui legalitas sesuai dengan klasifikasi KBLI 2025.
            </li>
            <li className="leading-relaxed">
              <strong>Pembersihan Legalitas Kasus Khusus:</strong> Segera menyelesaikan perbaikan dokumen perizinan vendor yang menjadi temuan, seperti pengiriman SBUJK CV Bukit Harta Agung serta pembaruan legalitas akibat perubahan nama PT Cahaya Anugrah Sarana Catering.
            </li>
            <li className="leading-relaxed">
              <strong>Digitalisasi Sistem Validasi:</strong> Segera merealisasikan integrasi fitur validasi otomatis KBLI dan legalitas pada sistem iSourcing dan SAP untuk memblokir rilis PO/OA secara sistemik apabila terjadi ketidaksesuaian izin.
            </li>
            <li className="leading-relaxed">
              <strong>Audit Berkala SIPM:</strong> Melakukan pemantauan dan rekonsiliasi dokumen legalitas setiap 6 bulan sekali guna memastikan seluruh data vendor dalam <em>Vendor Master Data</em> aktif dan patuh.
            </li>
          </ol>
        </section>

        {/* Signature Box */}
        <div className="border-t-2 border-slate-900 pt-6 mt-8 flex justify-between items-end text-xs text-slate-900 font-mono">
          <div>
            <p className="font-black uppercase">Governance &amp; Compliance Procurement Team</p>
            <p className="text-slate-600 mt-0.5">Sinarmas Mining Operations</p>
          </div>
          <div className="text-right">
            <p className="text-slate-600">Tanggal Rilis Laporan:</p>
            <p className="font-black text-slate-900">29 Juli 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};
