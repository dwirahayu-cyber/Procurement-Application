import React, { useState } from 'react';
import { VENDOR_FINDINGS_ITEM20 } from '../data/auditData';
import { VendorFinding } from '../types';
import { AlertTriangle, ShieldAlert, Building2, Search, CheckCircle2, FileWarning, ArrowRight, Sparkles, Filter } from 'lucide-react';

export const LegalityDeepDive: React.FC = () => {
  const [selectedSection, setSelectedSection] = useState<string>('ALL');
  const [interactiveVendorName, setInteractiveVendorName] = useState('');
  const [interactiveKbli, setInteractiveKbli] = useState('');
  const [interactiveWorkScope, setInteractiveWorkScope] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    status: 'SUITABLE' | 'MISMATCH' | 'MISSING_PERMIT';
    notes: string;
    requiredPermits: string[];
  } | null>(null);

  const filteredVendorFindings = VENDOR_FINDINGS_ITEM20.filter((v) => {
    if (selectedSection === 'ALL') return true;
    return v.auditSection === selectedSection;
  });

  const handleTestKbliVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!interactiveWorkScope) return;

    const lowerScope = interactiveWorkScope.toLowerCase();
    const lowerKbli = interactiveKbli.toLowerCase();

    // Smart heuristic logic for test verifier
    if (lowerScope.includes('konstruksi') || lowerScope.includes('sipil') || lowerScope.includes('jembatan')) {
      if (!lowerKbli.includes('410') && !lowerKbli.includes('420') && !lowerKbli.includes('konstruksi')) {
        setVerificationResult({
          status: 'MISMATCH',
          notes: 'Ditemukan indikasi Mismatch KBLI! Pekerjaan konstruksi sipil pertambangan memerlukan KBLI Kelompok 41/42 dan wajib dilengkapi SBUJK (Sertifikat Badan Usaha Jasa Konstruksi).',
          requiredPermits: ['SBUJK Aktif Bidang Pertambangan/Sipil', 'NIB KBLI 41xxx / 42xxx', 'Izin K3 Konstruksi']
        });
      } else {
        setVerificationResult({
          status: 'MISSING_PERMIT',
          notes: 'KBLI bidang konstruksi telah sesuai, namun wajib dilakukan verifikasi keaktifan dokumen SBUJK fisik di sistem SIPM sebelum rilis PO.',
          requiredPermits: ['Verifikasi SBUJK Aktif', 'IUJP Penunjang Konstruksi Tambang']
        });
      }
    } else if (lowerScope.includes('catering') || lowerScope.includes('makanan') || lowerScope.includes('mess')) {
      if (!lowerKbli.includes('56290') && !lowerKbli.includes('catering industri')) {
        setVerificationResult({
          status: 'MISMATCH',
          notes: 'KBLI Catering Event (56210) TIDAK BISA digunakan untuk operasional catering harian mess/site tambang. Wajib menggunakan KBLI 56290 (Jasa Boga Industri).',
          requiredPermits: ['KBLI 56290 (Jasa Boga Industri)', 'Sertifikat Laik Higiene Sanitasi Jasa Boga', 'Sertifikat Halal & ISO 22000']
        });
      } else {
        setVerificationResult({
          status: 'SUITABLE',
          notes: 'KBLI telah sesuai dengan klasifikasi Catering Industri. Pastikan Sertifikat Higiene Sanitasi masih aktif.',
          requiredPermits: ['Sertifikat Laik Higiene Sanitasi Aktif']
        });
      }
    } else {
      setVerificationResult({
        status: 'SUITABLE',
        notes: 'Informasi awal KBLI sesuai dengan deskripsi pekerjaan. Disarankan CS tetap mengunggah copy NIB terbaru untuk validasi ulang KBLI 2025 di SIPM.',
        requiredPermits: ['Verifikasi NIB KBLI 2025', 'Checklist Compliance Category Specialist']
      });
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner Alert for Item 20 */}
      <div className="bg-rose-50 border-2 border-rose-600 p-6 relative overflow-hidden shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-rose-600 text-white shrink-0 border border-rose-700">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-rose-600 text-white text-xs font-black px-2.5 py-0.5 uppercase tracking-widest font-mono">
                  ITEM 20 - WEAK (HIGH PRIORITY)
                </span>
                <span className="text-xs font-bold text-rose-800 bg-rose-100 px-2 py-0.5 border border-rose-300 font-mono">
                  Temuan Berulang Semester
                </span>
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 mt-1.5">Business Permit &amp; Legality Document</h2>
              <p className="text-xs text-slate-800 mt-1 max-w-4xl leading-relaxed">
                Aspek perizinan dan legalitas vendor konsisten dikategorikan &quot;WEAK&quot;. Ditemukan ketidaksesuaian KBLI pada NIB vendor dengan pekerjaan fisik di lapangan (10% sampel RKPLH), serta ketidaklengkapan dokumen perizinan teknis khusus seperti SBUJK dan IUJP pada 55% sampel pekerjaan berisiko tinggi (RK3L).
              </p>
            </div>
          </div>

          <div className="shrink-0 bg-white border border-rose-600 p-3 text-right font-mono">
            <span className="text-[10px] text-slate-500 block uppercase">Tingkat Risiko Hukum:</span>
            <span className="text-sm font-black text-rose-600 uppercase">HIGH / CRITICAL</span>
          </div>
        </div>
      </div>

      {/* Sampling Analysis Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 20.A: RKPLH */}
        <div className="bg-white border border-slate-900 p-6 space-y-4 shadow-sm">
          <div className="flex justify-between items-start border-b border-slate-200 pb-3 font-mono">
            <div>
              <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 border border-slate-300">
                Temuan 20.A (RKPLH)
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-1 font-sans">Evaluasi Lingkungan Hidup &amp; Izin Usaha General</h3>
            </div>
            <span className="text-xs text-slate-600 bg-slate-100 px-2 py-1 border border-slate-300">29 Sampel (9% Populasi)</span>
          </div>

          <div className="bg-slate-50 p-4 border border-slate-300 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-600">Ketidaksesuaian KBLI:</span>
              <strong className="text-amber-800 font-bold">10% (3 dari 29 Pengadaan)</strong>
            </div>
            <div className="w-full bg-slate-200 h-2 border border-slate-300">
              <div className="bg-amber-600 h-full" style={{ width: '10%' }}></div>
            </div>
            <p className="text-[11px] text-slate-700 pt-1 leading-relaxed">
              Izin usaha NIB terdaftar pada vendor tidak mencakup bidang pekerjaan fisik yang sebenarnya dieksekusi di lapangan tambang.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Contoh Vendor Terdampak:</h4>
            <div className="p-3 bg-slate-50 border border-slate-300 space-y-2">
              <div>
                <strong className="text-slate-900 block font-bold">1. PT Lintech Duta Pratama</strong>
                <p className="text-slate-600 text-[11px]">Terdaftar KBLI 4659 (Perdagangan Mesin), namun mengeksekusi pekerjaan Konstruksi &amp; Maintenance Alat Berat.</p>
              </div>
              <div className="pt-2 border-t border-slate-300">
                <strong className="text-slate-900 block font-bold">2. PT Cahaya Anugrah Sarana Catering</strong>
                <p className="text-slate-600 text-[11px]">Terdaftar KBLI 56210 (Catering Event), namun mengeksekusi Catering Industri Mess Harian. Belum merampungkan update legalitas perubahan nama PT.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 20.B: RK3L High Risk */}
        <div className="bg-white border-2 border-rose-600 p-6 space-y-4 shadow-sm">
          <div className="flex justify-between items-start border-b border-slate-200 pb-3 font-mono">
            <div>
              <span className="text-xs font-bold text-rose-800 bg-rose-100 px-2 py-0.5 border border-rose-300">
                Temuan 20.B (RK3L High Risk)
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-1 font-sans">Pekerjaan Risiko Tinggi Kategori A &amp; B1</h3>
            </div>
            <span className="text-xs text-slate-600 bg-slate-100 px-2 py-1 border border-slate-300">42 Sampel (12% Populasi)</span>
          </div>

          <div className="bg-rose-50 p-4 border border-rose-300 space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-slate-700">Tingkat Ketidaksesuaian Dokumen:</span>
              <strong className="text-rose-700 font-bold">55% (21 dari 42 Pengadaan)</strong>
            </div>
            <div className="w-full bg-rose-200 h-2 border border-rose-300">
              <div className="bg-rose-600 h-full" style={{ width: '55%' }}></div>
            </div>
            <p className="text-[11px] text-slate-700 pt-1 leading-relaxed">
              Penyedia jasa mengeksekusi pekerjaan berisiko tinggi tanpa ditopang dokumen perizinan teknis khusus seperti SBUJK atau IUJP pertambangan yang relevan.
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">Contoh Vendor &amp; Kategori Terdampak:</h4>
            <div className="p-3 bg-rose-50 border border-rose-200 space-y-2">
              <div>
                <strong className="text-rose-900 block font-bold">1. CV Bukit Harta Agung</strong>
                <p className="text-slate-700 text-[11px]">Mengeksekusi Pekerjaan Konstruksi Sipil Sub-surface Risiko Tinggi A tanpa melampirkan Sertifikat Badan Usaha Jasa Konstruksi (SBUJK).</p>
              </div>
              <div className="pt-2 border-t border-rose-200">
                <strong className="text-rose-900 block font-bold">2. Kelompok Penyedia Jasa Lifting &amp; Electrical High-Risk</strong>
                <p className="text-slate-700 text-[11px]">Tidak melampirkan IUJP (Izin Usaha Jasa Pertambangan Penunjang) atau sertifikasi keselamatan K3 Kemenaker/ESDM.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vendor Findings Matrix Table */}
      <div className="bg-white border border-slate-900 p-6 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-slate-900" />
              <span>Matriks Temuan Spesifik Vendor (Audit Item 20)</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">Daftar vendor sampel audit yang memiliki isu KBLI, perizinan khusus, atau legalitas perubahan nama.</p>
          </div>

          <div className="flex items-center space-x-2 font-mono text-xs">
            <button
              onClick={() => setSelectedSection('ALL')}
              className={`px-3 py-1 font-bold border transition ${selectedSection === 'ALL' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-300'}`}
            >
              Semua
            </button>
            <button
              onClick={() => setSelectedSection('20.A (RKPLH)')}
              className={`px-3 py-1 font-bold border transition ${selectedSection === '20.A (RKPLH)' ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-800 border-slate-300'}`}
            >
              20.A (RKPLH)
            </button>
            <button
              onClick={() => setSelectedSection('20.B (RK3L)')}
              className={`px-3 py-1 font-bold border transition ${selectedSection === '20.B (RK3L)' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-800 border-slate-300'}`}
            >
              20.B (RK3L)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredVendorFindings.map((finding) => (
            <div
              key={finding.id}
              className="bg-slate-50 border border-slate-300 p-5 space-y-3 hover:border-slate-900 transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-white font-bold mr-2">
                    {finding.auditSection}
                  </span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 border ${
                    finding.riskLevel === 'HIGH_RISK_A' ? 'bg-rose-100 text-rose-800 border-rose-400' : 'bg-amber-100 text-amber-800 border-amber-400'
                  }`}>
                    {finding.riskLevel}
                  </span>
                  <h4 className="text-sm font-black text-slate-900 mt-2">{finding.vendorName}</h4>
                </div>
                <span className="text-[10px] font-mono px-2 py-1 bg-rose-600 text-white font-bold uppercase">
                  {finding.vendorStatus}
                </span>
              </div>

              <div className="space-y-1.5 text-xs bg-white p-3 border border-slate-300 font-sans">
                <div>
                  <span className="text-slate-500 block text-[10px] font-mono">KBLI Terdaftar di NIB:</span>
                  <span className="text-slate-900 font-mono font-bold">{finding.registeredKbli}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] font-mono">Pekerjaan Riil Lapangan:</span>
                  <span className="text-slate-900 font-semibold">{finding.actualWorkScope}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] font-mono">Deskripsi Temuan:</span>
                  <span className="text-rose-700 font-medium">{finding.issueDescription}</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-700 block mb-1">Dokumen Perizinan Wajib / Missing:</span>
                <div className="flex flex-wrap gap-1.5">
                  {finding.missingLicenses.map((lic, i) => (
                    <span key={i} className="text-[10px] bg-rose-100 text-rose-900 border border-rose-300 px-2 py-0.5 font-bold">
                      ⚠️ {lic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-300 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-600">Penanggung Jawab: <strong className="text-slate-900">{finding.responsibleParty}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive KBLI Verification Helper Tool */}
      <div className="bg-slate-900 text-white border-2 border-slate-900 p-6 space-y-4 shadow-md">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-blue-600 text-white shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">Interactive KBLI &amp; Legal Compliance Checker</h3>
            <p className="text-xs text-slate-300">Gunakan kalkulator ini untuk menguji kesesuaian KBLI vendor terhadap deskripsi lingkup pekerjaan sebelum rilis sourcing.</p>
          </div>
        </div>

        <form onSubmit={handleTestKbliVerification} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-xs text-slate-300 block mb-1 font-mono uppercase text-[10px]">Nama Vendor</label>
            <input
              type="text"
              value={interactiveVendorName}
              onChange={(e) => setInteractiveVendorName(e.target.value)}
              placeholder="Contoh: PT Contractor Maju"
              className="w-full bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1 font-mono uppercase text-[10px]">Kode / Nama KBLI di NIB</label>
            <input
              type="text"
              value={interactiveKbli}
              onChange={(e) => setInteractiveKbli(e.target.value)}
              placeholder="Contoh: KBLI 41019 atau 4659"
              className="w-full bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="text-xs text-slate-300 block mb-1 font-mono uppercase text-[10px]">Deskripsi Lingkup Pekerjaan (Scope of Work)</label>
            <input
              type="text"
              value={interactiveWorkScope}
              onChange={(e) => setInteractiveWorkScope(e.target.value)}
              placeholder="Contoh: Konstruksi Jembatan Tambang / Catering Mess"
              className="w-full bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div className="md:col-span-3 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-sm flex items-center space-x-2 border border-blue-400"
            >
              <span>Uji Kesesuaian KBLI &amp; Perizinan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {verificationResult && (
          <div className={`p-4 border mt-4 text-xs space-y-3 font-sans ${
            verificationResult.status === 'MISMATCH'
              ? 'bg-rose-950 text-rose-200 border-rose-600'
              : verificationResult.status === 'MISSING_PERMIT'
              ? 'bg-amber-950 text-amber-200 border-amber-600'
              : 'bg-emerald-950 text-emerald-200 border-emerald-600'
          }`}>
            <div className="flex items-center space-x-2 font-bold text-sm uppercase font-mono">
              {verificationResult.status === 'MISMATCH' && <FileWarning className="w-5 h-5 text-rose-400" />}
              {verificationResult.status === 'MISSING_PERMIT' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
              {verificationResult.status === 'SUITABLE' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
              <span>Hasil Verifikasi: {verificationResult.status}</span>
            </div>
            <p className="leading-relaxed">{verificationResult.notes}</p>
            <div>
              <span className="font-bold uppercase text-[10px] font-mono block mb-1">Dokumen Perizinan Wajib Diunggah ke SIPM:</span>
              <div className="flex flex-wrap gap-2">
                {verificationResult.requiredPermits.map((p, idx) => (
                  <span key={idx} className="bg-slate-900 px-2.5 py-1 border border-slate-700 font-mono text-[10px] text-white font-bold">
                    ✓ {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
