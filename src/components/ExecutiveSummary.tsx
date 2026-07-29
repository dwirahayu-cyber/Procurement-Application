import React from 'react';
import { AUDIT_KPIS, AUDIT_PARAMETERS, VENDOR_FINDINGS_ITEM20, ACTION_PLAN_ITEMS } from '../data/auditData';
import { AlertTriangle, CheckCircle2, ShieldAlert, ArrowRight, TrendingUp, Building2, FileCheck, Layers, ExternalLink } from 'lucide-react';

interface ExecutiveSummaryProps {
  setActiveTab: (tab: string) => void;
}

export const ExecutiveSummary: React.FC<ExecutiveSummaryProps> = ({ setActiveTab }) => {
  return (
    <div className="space-y-8">
      {/* Executive Alert Banner */}
      <div className="bg-slate-900 border-2 border-slate-900 p-6 shadow-sm text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-2.5 bg-rose-500 text-white shrink-0 mt-0.5">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono font-black uppercase tracking-widest text-rose-400 bg-rose-950 px-2 py-0.5 border border-rose-800">
                Temuan Berulang (WEAK)
              </span>
              <span className="text-xs text-slate-400 font-mono">Ref: Item 20</span>
            </div>
            <h2 className="text-base font-extrabold text-white mt-1 uppercase tracking-wide">Ringkasan Eksekutif - Asesmen Internal Semester II 2025</h2>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Dari 22 parameter yang dievaluasi, <strong>21 parameter (95.5%)</strong> dinilai &quot;Good&quot; atau &quot;Satisfactory&quot;. Namun, terdapat satu temuan berulang berkategori <strong>&quot;WEAK&quot;</strong> pada <em>Business Permit &amp; Legality Document (Item 20)</em> yang memerlukan langkah korektif dan preventif segera untuk memitigasi risiko hukum dan kepatuhan Sinarmas Mining.
            </p>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('legality')}
          className="shrink-0 px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5 shadow-sm border border-rose-400"
        >
          <span>Deep Dive Item 20</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Primary KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Parameters */}
        <div className="bg-white border-2 border-slate-900 p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-slate-500">Total Parameter Audit</p>
              <h3 className="text-3xl font-black text-slate-900 mt-2 font-mono">{AUDIT_KPIS.totalParameters} <span className="text-xs font-normal text-slate-500">Items</span></h3>
            </div>
            <div className="p-2.5 bg-slate-100 text-slate-900 border border-slate-300">
              <Layers className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-xs font-mono">
            <span className="text-emerald-700 font-bold">95.5% Compliance</span>
            <span className="text-slate-500">22 Bidang</span>
          </div>
        </div>

        {/* Card 2: Good & Satisfactory */}
        <div className="bg-white border-2 border-slate-900 p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-emerald-700">Good / Satisfactory</p>
              <h3 className="text-3xl font-black text-emerald-700 mt-2 font-mono">
                {AUDIT_KPIS.goodCount + AUDIT_KPIS.satisfactoryCount} <span className="text-xs font-normal text-slate-500">/ 22 Items</span>
              </h3>
            </div>
            <div className="p-2.5 bg-emerald-50 text-emerald-700 border border-emerald-300">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-xs text-slate-600 font-mono">
            <span>{AUDIT_KPIS.goodCount} Good</span>
            <span>•</span>
            <span>{AUDIT_KPIS.satisfactoryCount} Satisfactory</span>
            <span className="text-emerald-700 font-bold">Closed</span>
          </div>
        </div>

        {/* Card 3: WEAK Area (Item 20) */}
        <div className="bg-white border-2 border-rose-600 p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-rose-600">Kategori WEAK (High Priority)</p>
              <h3 className="text-3xl font-black text-rose-600 mt-2 font-mono">1 <span className="text-xs font-normal text-slate-500">Item (Item 20)</span></h3>
            </div>
            <div className="p-2.5 bg-rose-50 text-rose-600 border border-rose-300">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-xs text-rose-700 font-mono">
            <span>Temuan Berulang</span>
            <span className="bg-rose-100 text-rose-800 px-2 py-0.5 font-bold uppercase border border-rose-300">Permit &amp; KBLI</span>
          </div>
        </div>

        {/* Card 4: Sampling Non-Compliance Breakdown */}
        <div className="bg-white border-2 border-slate-900 p-5 relative overflow-hidden shadow-sm">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-amber-700">RK3L High Risk Mismatch</p>
              <h3 className="text-3xl font-black text-amber-700 mt-2 font-mono">55% <span className="text-xs font-normal text-slate-500">(21 / 42 Sampel)</span></h3>
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-700 border border-amber-300">
              <Building2 className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-xs text-slate-600 font-mono">
            <span>RKPLH Mismatch: <strong className="text-amber-700">10% (3/29)</strong></span>
            <span className="text-slate-900 font-bold">SBUJK Issue</span>
          </div>
        </div>
      </div>

      {/* 3 Key Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-900 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm mb-3">
              <span className="w-6 h-6 bg-emerald-600 text-white flex items-center justify-center text-xs font-black">1</span>
              <h3 className="uppercase tracking-wider">Dominasi Performa Positif</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Sebanyak <strong>21 dari 22 parameter</strong> kendali internal berada di zona aman (&quot;Good&quot; atau &quot;Satisfactory&quot;). Parameter utama seperti <em>Surrogate, Cost Saving, Direct Appointment, Direct Selection</em>, dan <em>Tender</em> berhasil dikelola dengan baik dan seluruh temuan minor sebelumnya telah diklasifikasikan <strong>CLOSED</strong>.
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 text-[11px] text-slate-600 flex items-center justify-between font-mono">
            <span>Status: Compliance Memadai</span>
            <span className="text-emerald-700 font-bold">21 Closed</span>
          </div>
        </div>

        <div className="bg-white border-2 border-rose-600 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center space-x-2 text-rose-700 font-bold text-sm mb-3">
              <span className="w-6 h-6 bg-rose-600 text-white flex items-center justify-center text-xs font-black">2</span>
              <h3 className="uppercase tracking-wider">Kelemahan Berulang Legalitas Vendor</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Kepatuhan aspek <em>Business Permit &amp; Legality Document</em> konsisten dikategori <strong>&quot;WEAK&quot;</strong>. Masih ditemukan ketidaksesuaian KBLI vendor dengan pekerjaan riil pada <strong>10% sampel RKPLH</strong> dan <strong>55% sampel risiko tinggi RK3L</strong> (termasuk ketiadaan SBUJK / IUJP).
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 text-[11px] text-slate-600 flex items-center justify-between font-mono">
            <span>Kasus: PT Lintech, CAS Catering, CV Bukit Harta</span>
            <span className="text-rose-600 font-bold uppercase">Weak (Item 20)</span>
          </div>
        </div>

        <div className="bg-white border border-slate-900 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm mb-3">
              <span className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center text-xs font-black">3</span>
              <h3 className="uppercase tracking-wider">Urgensi Sistem Validasi Otomatis</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Rekomendasi ditekankan pada <strong>digitalisasi kontrol kepatuhan</strong> melalui sistem <strong>iSourcing dan SAP</strong> untuk mencegah kesalahan input manual serta secara otomatis memblokir penerbitan PO/OA pada vendor yang tidak memiliki izin sesuai.
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 text-[11px] text-slate-600 flex items-center justify-between font-mono">
            <span>Mandatory Action Plan CAPA</span>
            <span className="text-blue-700 font-bold">4 Pilar CAPA</span>
          </div>
        </div>
      </div>

      {/* Visual Status Breakdown & Sampling Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Audit Category Status Distribution */}
        <div className="bg-white border border-slate-900 p-6 shadow-sm">
          <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center justify-between border-b border-slate-200 pb-2">
            <span>Distribusi Kategori Audit (22 Parameter)</span>
            <span className="font-mono text-[10px] text-slate-500">H2 2025</span>
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-emerald-700 font-bold">GOOD (72.7%)</span>
                <span className="text-slate-800">16 Parameter</span>
              </div>
              <div className="w-full bg-slate-100 h-3 border border-slate-300">
                <div className="bg-emerald-600 h-full" style={{ width: '72.7%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-sky-700 font-bold">SATISFACTORY (22.7%)</span>
                <span className="text-slate-800">5 Parameter</span>
              </div>
              <div className="w-full bg-slate-100 h-3 border border-slate-300">
                <div className="bg-sky-600 h-full" style={{ width: '22.7%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1 font-mono">
                <span className="text-rose-600 font-bold">WEAK / HIGH RISK (4.6%)</span>
                <span className="text-rose-600 font-bold">1 Parameter (Item 20)</span>
              </div>
              <div className="w-full bg-slate-100 h-3 border border-slate-300">
                <div className="bg-rose-600 h-full" style={{ width: '4.6%' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-50 border border-slate-300 text-xs text-slate-700 space-y-2">
            <div className="flex items-center justify-between font-mono">
              <span className="font-bold">Status Tindak Lanjut:</span>
              <span className="text-emerald-700 font-bold">21 CLOSED / 1 OPEN</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-normal">
              *Seluruh kekurangan administratif minor pada proses Sourcing &amp; Contract Governance telah diselesaikan secara disiplin.
            </p>
          </div>
        </div>

        {/* Right Column (Span 2): Sampling Findings Breakdown */}
        <div className="lg:col-span-2 bg-white border border-slate-900 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-slate-200 pb-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900 flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-slate-900" />
              <span>Rincian Evaluasi Sampel Legalitas &amp; QHSE (Item 20)</span>
            </h3>
            <button
              onClick={() => setActiveTab('legality')}
              className="text-xs text-blue-600 hover:text-blue-800 flex items-center space-x-1 font-bold uppercase tracking-wider"
            >
              <span>Detail Sampel Vendor</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* RKPLH Box */}
            <div className="bg-slate-50 border border-slate-300 p-4">
              <div className="flex justify-between items-start mb-2 font-mono">
                <span className="text-xs font-bold text-slate-900">20.A - RKPLH (Lingkungan)</span>
                <span className="text-[10px] px-2 py-0.5 bg-slate-200 text-slate-800 font-bold">Populasi: 9%</span>
              </div>
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-2xl font-black font-mono text-slate-900">29</span>
                <span className="text-xs text-slate-600">Sampel Pengadaan</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-700 font-mono">
                  <span>Temuan Mismatch KBLI:</span>
                  <strong className="text-amber-700">3 Pengadaan (10%)</strong>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div className="bg-amber-600 h-full" style={{ width: '10%' }}></div>
                </div>
                <p className="text-[11px] text-slate-600 pt-1">
                  Contoh: PT Lintech Duta Pratama &amp; PT CAS Catering (KBLI NIB tak sesuai riil).
                </p>
              </div>
            </div>

            {/* RK3L Box */}
            <div className="bg-rose-50 border border-rose-300 p-4">
              <div className="flex justify-between items-start mb-2 font-mono">
                <span className="text-xs font-bold text-rose-800">20.B - RK3L (Risiko Tinggi A &amp; B1)</span>
                <span className="text-[10px] px-2 py-0.5 bg-rose-200 text-rose-900 font-bold border border-rose-300">Populasi: 12%</span>
              </div>
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-2xl font-black font-mono text-rose-900">42</span>
                <span className="text-xs text-slate-600">Sampel High-Risk</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-700 font-mono">
                  <span>Temuan Izin Tak Sesuai:</span>
                  <strong className="text-rose-700 font-bold">21 Pengadaan (55%)</strong>
                </div>
                <div className="w-full bg-rose-200 h-2 border border-rose-300">
                  <div className="bg-rose-600 h-full" style={{ width: '55%' }}></div>
                </div>
                <p className="text-[11px] text-slate-600 pt-1">
                  Tanpa SBUJK / IUJP khusus (Contoh: CV Bukit Harta Agung tanpa SBUJK).
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-blue-50 border border-blue-300 text-xs text-blue-900 flex items-center justify-between font-sans">
            <span className="flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Pemberlakuan kualifikasi KBLI 2025 &amp; SBUJK menjadi syarat wajib sebelum rilis PO/OA.</span>
            </span>
            <button
              onClick={() => setActiveTab('actions')}
              className="text-[11px] font-bold underline text-blue-700 hover:text-blue-900 shrink-0 ml-2"
            >
              Timeline CAPA &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Required Action Pillars Preview */}
      <div className="bg-white border border-slate-900 p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-slate-200 pb-2">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">4 Pilar Tindakan Korektif &amp; Preventif (CAPA)</h3>
            <p className="text-xs text-slate-600 mt-0.5">Langkah wajib manajemen untuk menegakkan tata kelola pengadaan bebas dari risiko hukum.</p>
          </div>
          <button
            onClick={() => setActiveTab('actions')}
            className="text-xs text-blue-600 hover:text-blue-800 font-bold uppercase tracking-wider flex items-center space-x-1"
          >
            <span>Kelola CAPA</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACTION_PLAN_ITEMS.map((item) => (
            <div key={item.id} className="bg-slate-50 border border-slate-300 p-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2 font-mono">
                  <span className="text-[10px] px-2 py-0.5 bg-slate-900 text-white font-bold">
                    Pilar #{item.pillarNumber}
                  </span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 border ${
                    item.status === 'IN_PROGRESS' ? 'bg-sky-100 text-sky-800 border-sky-300' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 line-clamp-2 mt-1">{item.title}</h4>
                <p className="text-[11px] text-slate-600 mt-1 line-clamp-2">{item.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300">
                <div className="flex justify-between text-[10px] text-slate-600 mb-1 font-mono">
                  <span>Progres: {item.progress}%</span>
                  <span>{item.deadline}</span>
                </div>
                <div className="w-full bg-slate-200 h-2 border border-slate-300">
                  <div className="bg-blue-600 h-full" style={{ width: `${item.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
