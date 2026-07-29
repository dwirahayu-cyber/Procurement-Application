import React from 'react';
import { ShieldCheck, FileText, AlertTriangle, Download, RefreshCw, Layers, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onPrintReport: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, onPrintReport }) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-xl">
      {/* Top Corporate Strip */}
      <div className="bg-amber-600 px-4 py-1 text-xs font-semibold tracking-wider text-slate-950 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded font-mono text-[10px] uppercase font-bold">Sinarmas Mining</span>
          <span>Governance & Compliance Procurement Audit Internal – Semester II 2025</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="hidden sm:inline">Dokumen Rahasia Internal Perusahaan</span>
          <span className="inline-flex items-center text-[11px] bg-slate-950/40 text-amber-200 px-2 py-0.5 rounded border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
            Status Audit: Final Report
          </span>
        </div>
      </div>

      {/* Main Header Header Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-400 shadow-inner">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
                  Audit Internal Pengadaan SMM
                  <span className="text-xs font-normal px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    Semester II 2025
                  </span>
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5 flex flex-wrap items-center gap-2">
                  <span><strong>Kepada:</strong> VP Corporate Procurement & Chief Procurement Ops</span>
                  <span className="text-slate-600">•</span>
                  <span><strong>Dari:</strong> Governance & Compliance Procurement Team</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onPrintReport}
              className="inline-flex items-center space-x-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg border border-slate-700 transition shadow-sm"
              title="Cetak atau Unduh Laporan Memo Audit"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>Cetak / Export PDF</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex space-x-1 sm:space-x-2 mt-6 overflow-x-auto pb-1 scrollbar-none border-b border-slate-800">
          {[
            { id: 'summary', label: 'Executive Summary', icon: Layers },
            { id: 'parameters', label: '22 Parameter Matrix', icon: CheckCircle2, badge: '22 Items' },
            { id: 'legality', label: 'Item 20 Legality Deep Dive', icon: AlertTriangle, badge: 'Weak Area', badgeColor: 'bg-rose-500/20 text-rose-300 border-rose-500/40' },
            { id: 'actions', label: 'Follow-up CAPA Plan', icon: FileText, badge: '4 Actions' },
            { id: 'ai-assistant', label: 'AI Compliance & KBLI Assistant', icon: RefreshCw, badge: 'Gemini AI' },
            { id: 'memo-doc', label: 'Memo Audit Resmi', icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2.5 text-xs font-medium rounded-t-lg transition whitespace-nowrap border-b-2 ${
                  isActive
                    ? 'bg-slate-800/80 text-amber-400 border-amber-500 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-semibold ${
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
