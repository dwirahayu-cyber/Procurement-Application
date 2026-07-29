import React, { useState, useMemo } from 'react';
import { AUDIT_PARAMETERS } from '../data/auditData';
import { AuditParameter, AuditCategory, SubDomain } from '../types';
import { Search, Filter, AlertTriangle, CheckCircle2, Info, ChevronRight, X, ShieldAlert, Check, FileText } from 'lucide-react';

interface ParameterMatrixProps {
  onSelectLegalityDeepDive: () => void;
}

export const ParameterMatrix: React.FC<ParameterMatrixProps> = ({ onSelectLegalityDeepDive }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedSubDomain, setSelectedSubDomain] = useState<string>('ALL');
  const [selectedParamModal, setSelectedParamModal] = useState<AuditParameter | null>(null);

  const filteredParameters = useMemo(() => {
    return AUDIT_PARAMETERS.filter((param) => {
      const matchesSearch =
        param.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        param.itemCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        param.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = selectedStatus === 'ALL' || param.status === selectedStatus;
      const matchesSubDomain = selectedSubDomain === 'ALL' || param.subDomain === selectedSubDomain;

      return matchesSearch && matchesStatus && matchesSubDomain;
    });
  }, [searchQuery, selectedStatus, selectedSubDomain]);

  const subDomainOptions: SubDomain[] = [
    'Sourcing & Tender',
    'Direct Selection & Appointment',
    'Vendor Legality & Licensing',
    'Cost Management & Savings',
    'Contract & Surrogate Governance',
    'QHSE & Compliance (RK3L/RKPLH)'
  ];

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-5 rounded-xl">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Matriks Audit 22 Parameter Pengadaan SMM
            <span className="text-xs font-mono font-normal bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full border border-slate-700">
              Semester II 2025
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Evaluasi lengkap 22 bidang kendali internal mencakup proses sourcing, legalitas vendor, tata kelola kontrak, dan kepatuhan QHSE.
          </p>
        </div>

        {/* Quick Stats Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setSelectedStatus('ALL')}
            className={`px-3 py-1.5 rounded-lg border font-medium transition ${
              selectedStatus === 'ALL' ? 'bg-amber-500 text-slate-950 border-amber-400 font-semibold' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Semua (22)
          </button>
          <button
            onClick={() => setSelectedStatus('WEAK')}
            className={`px-3 py-1.5 rounded-lg border font-medium transition flex items-center space-x-1 ${
              selectedStatus === 'WEAK' ? 'bg-rose-500 text-white border-rose-400 font-semibold' : 'bg-slate-800 text-rose-300 border-rose-900/50 hover:bg-slate-700'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>WEAK (1)</span>
          </button>
          <button
            onClick={() => setSelectedStatus('SATISFACTORY')}
            className={`px-3 py-1.5 rounded-lg border font-medium transition ${
              selectedStatus === 'SATISFACTORY' ? 'bg-sky-500 text-white border-sky-400 font-semibold' : 'bg-slate-800 text-sky-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Satisfactory (5)
          </button>
          <button
            onClick={() => setSelectedStatus('GOOD')}
            className={`px-3 py-1.5 rounded-lg border font-medium transition ${
              selectedStatus === 'GOOD' ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-semibold' : 'bg-slate-800 text-emerald-300 border-slate-700 hover:bg-slate-700'
            }`}
          >
            Good (16)
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Input */}
        <div className="relative md:col-span-2">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama parameter, kode item, atau deskripsi temuan..."
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* SubDomain Dropdown */}
        <div className="relative">
          <select
            value={selectedSubDomain}
            onChange={(e) => setSelectedSubDomain(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 appearance-none cursor-pointer"
          >
            <option value="ALL">Semua Sub-Domain Governance ({subDomainOptions.length})</option>
            {subDomainOptions.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
          <Filter className="w-3.5 h-3.5 absolute right-3 top-3 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Parameters Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 font-semibold border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4 w-24">Kode Item</th>
                <th className="py-3.5 px-4">Nama Parameter Audit</th>
                <th className="py-3.5 px-4">Sub-Domain Governance</th>
                <th className="py-3.5 px-4 text-center">Hasil Kategori Audit</th>
                <th className="py-3.5 px-4 text-center">Status Temuan</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {filteredParameters.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-500 text-xs">
                    Tidak ditemukan parameter audit yang sesuai dengan filter pencarian.
                  </td>
                </tr>
              ) : (
                filteredParameters.map((param) => {
                  const isWeak = param.status === 'WEAK';
                  return (
                    <tr
                      key={param.id}
                      className={`hover:bg-slate-800/50 transition ${
                        isWeak ? 'bg-rose-950/20 hover:bg-rose-950/30' : ''
                      }`}
                    >
                      {/* Code */}
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-200">
                        <span className={`px-2 py-0.5 rounded border text-[11px] ${
                          isWeak ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-slate-800 text-slate-300 border-slate-700'
                        }`}>
                          {param.itemCode}
                        </span>
                      </td>

                      {/* Name */}
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-100 flex items-center space-x-2">
                          <span>{param.name}</span>
                          {isWeak && (
                            <span className="bg-rose-500 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.2 rounded uppercase animate-pulse">
                              Temuan Utama
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{param.description}</p>
                      </td>

                      {/* SubDomain */}
                      <td className="py-3.5 px-4 text-slate-300">
                        <span className="text-[11px] bg-slate-800/80 px-2 py-1 rounded text-slate-300 border border-slate-700/60">
                          {param.subDomain}
                        </span>
                      </td>

                      {/* Category Status */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                            param.status === 'WEAK'
                              ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                              : param.status === 'GOOD'
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                          }`}
                        >
                          {param.status === 'WEAK' && <ShieldAlert className="w-3 h-3 mr-1" />}
                          {param.status === 'GOOD' && <Check className="w-3 h-3 mr-1 text-emerald-400" />}
                          {param.status === 'SATISFACTORY' && <CheckCircle2 className="w-3 h-3 mr-1 text-sky-400" />}
                          {param.status}
                        </span>
                      </td>

                      {/* Follow up status */}
                      <td className="py-3.5 px-4 text-center font-mono text-[11px]">
                        <span
                          className={`px-2 py-0.5 rounded font-semibold ${
                            param.followUpStatus === 'CLOSED'
                              ? 'text-emerald-400 bg-emerald-950/40 border border-emerald-800/50'
                              : param.followUpStatus === 'OPEN'
                              ? 'text-rose-400 bg-rose-950/50 border border-rose-800/60 font-bold animate-pulse'
                              : 'text-amber-400 bg-amber-950/40 border border-amber-800/50'
                          }`}
                        >
                          {param.followUpStatus}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right">
                        {param.status === 'WEAK' ? (
                          <button
                            onClick={onSelectLegalityDeepDive}
                            className="inline-flex items-center space-x-1 px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[11px] rounded transition shadow-sm"
                          >
                            <span>Analisis Detail</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setSelectedParamModal(param)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-medium rounded border border-slate-700 transition"
                          >
                            <Info className="w-3.5 h-3.5 text-slate-400" />
                            <span>Detail</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detail for Parameter */}
      {selectedParamModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setSelectedParamModal(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800 hover:bg-slate-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-bold bg-amber-500/20 text-amber-400 px-2.5 py-1 rounded border border-amber-500/30">
                {selectedParamModal.itemCode}
              </span>
              <h3 className="text-lg font-bold text-white">{selectedParamModal.name}</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800">
              <div>
                <span className="text-slate-400 block">Sub-Domain Governance:</span>
                <span className="text-slate-200 font-medium">{selectedParamModal.subDomain}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Kategori Evaluasi Audit:</span>
                <span className={`font-bold ${
                  selectedParamModal.status === 'WEAK' ? 'text-rose-400' : selectedParamModal.status === 'GOOD' ? 'text-emerald-400' : 'text-sky-400'
                }`}>
                  {selectedParamModal.status}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Status Temuan Audit:</span>
                <span className="font-mono font-bold text-slate-200">{selectedParamModal.followUpStatus}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Status Audit Lalu:</span>
                <span className="text-slate-300 font-mono">{selectedParamModal.lastAuditStatus || 'Satisfactory'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Deskripsi Evaluasi</h4>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/40 p-3 rounded-lg border border-slate-800">
                {selectedParamModal.description}
              </p>
            </div>

            {selectedParamModal.keyFindings && selectedParamModal.keyFindings.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-wider flex items-center space-x-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Temuan / Catatan Auditor:</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedParamModal.keyFindings.map((finding, idx) => (
                    <li key={idx} className="flex items-start space-x-2 bg-slate-950/40 p-2 rounded border border-slate-800">
                      <span className="text-amber-400 font-bold">•</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedParamModal.recommendations && selectedParamModal.recommendations.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Rekomendasi / Tindak Lanjut:</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedParamModal.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start space-x-2 bg-emerald-950/20 p-2 rounded border border-emerald-900/30 text-emerald-200">
                      <span className="text-emerald-400 font-bold">&rarr;</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedParamModal(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg border border-slate-700"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
