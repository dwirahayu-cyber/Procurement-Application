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
      <div className="bg-gradient-to-r from-amber-900/40 via-slate-900 to-slate-900 border-l-4 border-amber-500 rounded-xl p-5 shadow-sm text-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg shrink-0 mt-0.5">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-amber-300">Ringkasan Eksekutif - Asesmen Internal Semester II 2025</h2>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Dari 22 parameter yang dievaluasi, <strong>21 parameter (95.5%)</strong> dinilai &quot;Good&quot; atau &quot;Satisfactory&quot;. Namun, terdapat satu temuan berulang berkategori <strong>&quot;WEAK&quot;</strong> pada <em>Business Permit &amp; Legality Document (Item 20)</em> yang memerlukan langkah korektif dan preventif segera untuk memitigasi risiko hukum dan kepatuhan Sinarmas Mining.
            </p>
          </div>
        </div>
        <button
          onClick={() => setActiveTab('legality')}
          className="shrink-0 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-xs rounded-lg transition flex items-center space-x-1.5 shadow-md"
        >
          <span>Deep Dive Item 20</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Primary KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Parameters */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Parameter Audit</p>
              <h3 className="text-3xl font-bold text-white mt-2 font-mono">{AUDIT_KPIS.totalParameters} <span className="text-xs font-normal text-slate-400">Parameter</span></h3>
            </div>
            <div className="p-3 bg-slate-800 text-slate-300 rounded-xl">
              <Layers className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs">
            <span className="text-emerald-400 font-medium">95.5% Zona Aman</span>
            <span className="text-slate-400">22 Bidang Kendali</span>
          </div>
        </div>

        {/* Card 2: Good & Satisfactory */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 relative overflow-hidden group hover:border-slate-700 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-emerald-400 uppercase tracking-wider">Good / Satisfactory</p>
              <h3 className="text-3xl font-bold text-emerald-300 mt-2 font-mono">
                {AUDIT_KPIS.goodCount + AUDIT_KPIS.satisfactoryCount} <span className="text-xs font-normal text-slate-400">/ 22 Items</span>
              </h3>
            </div>
            <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-400">
            <span>{AUDIT_KPIS.goodCount} Good</span>
            <span>•</span>
            <span>{AUDIT_KPIS.satisfactoryCount} Satisfactory</span>
            <span className="text-emerald-400 font-semibold">Closed Findings</span>
          </div>
        </div>

        {/* Card 3: WEAK Area (Item 20) */}
        <div className="bg-slate-900/80 border border-rose-900/40 rounded-xl p-5 relative overflow-hidden group hover:border-rose-700/50 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-rose-400 uppercase tracking-wider">Kategori WEAK (High Priority)</p>
              <h3 className="text-3xl font-bold text-rose-300 mt-2 font-mono">1 <span className="text-xs font-normal text-rose-400/80">Item (Item 20)</span></h3>
            </div>
            <div className="p-3 bg-rose-500/10 text-rose-400 rounded-xl border border-rose-500/20">
              <ShieldAlert className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs text-rose-300">
            <span>Temuan Berulang</span>
            <span className="bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded text-[10px] font-bold uppercase border border-rose-500/30">Business Permit &amp; KBLI</span>
          </div>
        </div>

        {/* Card 4: Sampling Non-Compliance Breakdown */}
        <div className="bg-slate-900/80 border border-amber-900/40 rounded-xl p-5 relative overflow-hidden group hover:border-amber-700/50 transition">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-medium text-amber-400 uppercase tracking-wider">RK3L High Risk Mismatch</p>
              <h3 className="text-3xl font-bold text-amber-300 mt-2 font-mono">55% <span className="text-xs font-normal text-slate-400">(21 / 42 Sampel)</span></h3>
            </div>
            <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl border border-amber-500/20">
              <Building2 className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-400">
            <span>RKPLH Mismatch: <strong className="text-amber-400">10% (3/29)</strong></span>
            <span className="text-amber-400 font-medium">SBUJK/IUJP Issue</span>
          </div>
        </div>
      </div>

      {/* 3 Key Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-slate-700 transition">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-sm mb-3">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs border border-emerald-500/30">1</span>
              <h3>Dominasi Performa Positif</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Sebanyak <strong>21 dari 22 parameter</strong> kendali internal berada di zona aman (&quot;Good&quot; atau &quot;Satisfactory&quot;). Parameter utama seperti <em>Surrogate, Cost Saving, Direct Appointment, Direct Selection</em>, dan <em>Tender</em> berhasil dikelola dengan baik dan seluruh temuan minor sebelumnya telah diklasifikasikan <strong>CLOSED</strong>.
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Status: Compliance Memadai</span>
            <span className="text-emerald-400 font-mono font-bold">21 Closed</span>
          </div>
        </div>

        <div className="bg-slate-900/70 border border-rose-900/30 rounded-xl p-6 flex flex-col justify-between hover:border-rose-800/50 transition">
          <div>
            <div className="flex items-center space-x-2 text-rose-400 font-semibold text-sm mb-3">
              <span className="w-6 h-6 rounded-full bg-rose-500/20 flex items-center justify-center text-xs border border-rose-500/30">2</span>
              <h3>Kelemahan Berulang Legalitas Vendor</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Kepatuhan aspek <em>Business Permit &amp; Legality Document</em> konsisten dikategori <strong>&quot;WEAK&quot;</strong>. Masih ditemukan ketidaksesuaian KBLI vendor dengan pekerjaan riil pada <strong>10% sampel RKPLH</strong> dan <strong>55% sampel risiko tinggi RK3L</strong> (termasuk ketiadaan SBUJK / IUJP).
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Kasus Khusus: PT Lintech, PT CAS Catering, CV Bukit Harta</span>
            <span className="text-rose-400 font-mono font-bold">Weak (Item 20)</span>
          </div>
        </div>

        <div className="bg-slate-900/70 border border-amber-900/30 rounded-xl p-6 flex flex-col justify-between hover:border-amber-800/50 transition">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm mb-3">
              <span className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center text-xs border border-amber-500/30">3</span>
              <h3>Urgensi Sistem Validasi Otomatis</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Rekomendasi ditekankan pada <strong>digitalisasi kontrol kepatuhan</strong> melalui sistem <strong>iSourcing dan SAP</strong> untuk mencegah kesalahan input manual serta secara otomatis memblokir penerbitan PO/OA pada vendor yang tidak memiliki izin sesuai.
            </p>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Mandatory Action Plan CAPA</span>
            <span className="text-amber-400 font-mono font-bold">4 Pilar CAPA</span>
          </div>
        </div>
      </div>

      {/* Visual Status Breakdown & Sampling Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Audit Category Status Distribution */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-100 mb-4 flex items-center justify-between">
            <span>Distribusi Kategori Audit (22 Parameter)</span>
            <span className="text-xs font-mono text-slate-400">Semester II 2025</span>
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-emerald-400 font-medium">GOOD (72.7%)</span>
                <span className="text-slate-300 font-mono">16 Parameter</span>
              </div>
              <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '72.7%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-sky-400 font-medium">SATISFACTORY (22.7%)</span>
                <span className="text-slate-300 font-mono">5 Parameter</span>
              </div>
              <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full" style={{ width: '22.7%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-rose-400 font-medium">WEAK / HIGH RISK (4.6%)</span>
                <span className="text-rose-400 font-mono font-bold">1 Parameter (Item 20)</span>
              </div>
              <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '4.6%' }}></div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-slate-950/60 rounded-lg border border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="flex items-center justify-between">
              <span>Status Tindak Lanjut Temuan:</span>
              <span className="text-emerald-400 font-semibold">21 CLOSED / 1 OPEN</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              *Seluruh kekurangan administratif minor pada proses Sourcing &amp; Contract Governance telah diselesaikan secara disiplin. Focus utama Manajemen saat ini ada pada Item 20.
            </p>
          </div>
        </div>

        {/* Right Column (Span 2): Sampling Findings Breakdown */}
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-xl p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center space-x-2">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>Rincian Evaluasi Sampel Legalitas &amp; QHSE (Item 20)</span>
            </h3>
            <button
              onClick={() => setActiveTab('legality')}
              className="text-xs text-amber-400 hover:text-amber-300 flex items-center space-x-1 font-medium"
            >
              <span>Lihat Detail Sampel Vendor</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* RKPLH Box */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-slate-300">20.A - RKPLH (Lingkungan)</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">Populasi: 9%</span>
              </div>
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-2xl font-bold font-mono text-white">29</span>
                <span className="text-xs text-slate-400">Sampel Pengadaan</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Temuan Mismatch KBLI:</span>
                  <strong className="text-amber-400">3 Pengadaan (10%)</strong>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full" style={{ width: '10%' }}></div>
                </div>
                <p className="text-[11px] text-slate-400 pt-1">
                  Contoh: PT Lintech Duta Pratama &amp; PT CAS Catering (KBLI NIB tak sesuai riil).
                </p>
              </div>
            </div>

            {/* RK3L Box */}
            <div className="bg-slate-950/70 border border-rose-900/30 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-rose-300">20.B - RK3L (Risiko Tinggi A &amp; B1)</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono border border-rose-500/30">Populasi: 12%</span>
              </div>
              <div className="flex items-baseline space-x-2 mb-2">
                <span className="text-2xl font-bold font-mono text-white">42</span>
                <span className="text-xs text-slate-400">Sampel Pekerjaan High-Risk</span>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Temuan Izin Tak Sesuai:</span>
                  <strong className="text-rose-400">21 Pengadaan (55%)</strong>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-rose-500 h-full" style={{ width: '55%' }}></div>
                </div>
                <p className="text-[11px] text-slate-400 pt-1">
                  Tanpa SBUJK / IUJP khusus (Contoh: CV Bukit Harta Agung tanpa SBUJK).
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg text-xs text-amber-200 flex items-center justify-between">
            <span className="flex items-center space-x-2">
              <FileCheck className="w-4 h-4 text-amber-400" />
              <span>Pemberlakuan kualifikasi KBLI 2025 &amp; SBUJK menjadi syarat wajib sebelum rilis PO/OA.</span>
            </span>
            <button
              onClick={() => setActiveTab('actions')}
              className="text-[11px] font-semibold underline text-amber-300 hover:text-white"
            >
              Lihat Timeline CAPA &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Required Action Pillars Preview */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="text-base font-semibold text-white">4 Pilar Tindakan Korektif &amp; Preventif (CAPA)</h3>
            <p className="text-xs text-slate-400 mt-0.5">Langkah wajib manajemen untuk menegakkan tata kelola pengadaan bebas dari risiko hukum.</p>
          </div>
          <button
            onClick={() => setActiveTab('actions')}
            className="text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center space-x-1"
          >
            <span>Kelola Status CAPA</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACTION_PLAN_ITEMS.map((item) => (
            <div key={item.id} className="bg-slate-950/80 border border-slate-800 rounded-lg p-4 flex flex-col justify-between hover:border-slate-700 transition">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold">
                    Pilar #{item.pillarNumber}
                  </span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                    item.status === 'IN_PROGRESS' ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {item.status}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200 line-clamp-2 mt-1">{item.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">{item.description}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                  <span>Progress: {item.progress}%</span>
                  <span className="font-mono">{item.deadline}</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full rounded-full" style={{ width: `${item.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
