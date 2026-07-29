import React from 'react';
import { ShieldCheck, FileText, AlertTriangle, Download, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onPrintReport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onPrintReport }) => {
  return (
    <header className="bg-slate-900 text-white border-b-2 border-slate-900 sticky top-0 z-40 shadow-md">
      {/* Top Corporate Strip */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 py-1.5 text-xs font-medium tracking-wider text-slate-300 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="bg-blue-600 text-white px-2 py-0.5 font-mono text-[10px] uppercase font-black tracking-widest">Sinarmas Mining</span>
          <span className="hidden sm:inline text-slate-300">Governance &amp; Compliance Procurement Audit Internal – Semester II 2025</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden md:inline text-[11px] text-slate-400 font-mono">Dokumen Rahasia Internal Perusahaan</span>
          <span className="inline-flex items-center text-[11px] bg-emerald-950 text-emerald-300 px-2 py-0.5 border border-emerald-700/60 font-mono font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
            Status Audit: Final Report
          </span>
        </div>
      </div>

      {/* Main Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-blue-600/20 border border-blue-500/40 text-blue-400 shrink-0">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2 font-sans uppercase">
                  Audit Internal Pengadaan SMM
                  <span className="text-xs font-mono font-normal px-2.5 py-0.5 bg-slate-800 text-slate-300 border border-slate-700">
                    Semester II 2025
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 flex flex-wrap items-center gap-2">
                  <span><strong>Kepada:</strong> VP Corporate Procurement &amp; Chief Procurement Ops</span>
                  <span className="text-slate-600">•</span>
                  <span><strong>Dari:</strong> Governance &amp; Compliance Procurement Team</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onPrintReport}
              className="inline-flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-sm border border-blue-400"
              title="Cetak atau Unduh Laporan Memo Audit"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Cetak / Export PDF</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 sm:space-x-2 mt-6 overflow-x-auto pb-1 scrollbar-none border-b border-slate-800">
          {[
            { id: 'summary', label: 'Executive Summary', icon: Layers },
            { id: 'parameters', label: '22 Parameter Matrix', icon: CheckCircle2, badge: '22 Items' },
            { id: 'legality', label: 'Item 20 Legality Deep Dive', icon: AlertTriangle, badge: 'Weak Area', badgeColor: 'bg-rose-950 text-rose-300 border-rose-600' },
            { id: 'actions', label: 'Follow-up CAPA Plan', icon: FileText, badge: '4 Actions' },
            { id: 'ai-assistant', label: 'AI Compliance & KBLI Assistant', icon: RefreshCw, badge: 'Gemini AI', badgeColor: 'bg-blue-950 text-blue-300 border-blue-600' },
            { id: 'memo-doc', label: 'Memo Audit Resmi', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2.5 text-xs font-bold transition whitespace-nowrap border-b-2 ${
                  isActive
                    ? 'bg-slate-800 text-blue-400 border-blue-500 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60 border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 border font-mono font-semibold ${
                    tab.badgeColor || 'bg-slate-800 text-slate-300 border-slate-700'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
