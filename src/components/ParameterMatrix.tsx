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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-900 p-5 shadow-sm">
        <div>
          <h2 className="text-base font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
            Matriks Audit 22 Parameter Pengadaan SMM
            <span className="text-xs font-mono font-normal bg-slate-900 text-white px-2.5 py-0.5 border border-slate-900">
              Semester II 2025
            </span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Evaluasi lengkap 22 bidang kendali internal mencakup proses sourcing, legalitas vendor, tata kelola kontrak, dan kepatuhan QHSE.
          </p>
        </div>

        {/* Quick Stats Pills */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <button
            onClick={() => setSelectedStatus('ALL')}
            className={`px-3 py-1.5 border font-bold transition ${
              selectedStatus === 'ALL' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
            }`}
          >
            Semua (22)
          </button>
          <button
            onClick={() => setSelectedStatus('WEAK')}
            className={`px-3 py-1.5 border font-bold transition flex items-center space-x-1 ${
              selectedStatus === 'WEAK' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-rose-700 border-rose-300 hover:bg-rose-50'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>WEAK (1)</span>
          </button>
          <button
            onClick={() => setSelectedStatus('SATISFACTORY')}
            className={`px-3 py-1.5 border font-bold transition ${
              selectedStatus === 'SATISFACTORY' ? 'bg-sky-600 text-white border-sky-600' : 'bg-white text-sky-700 border-sky-300 hover:bg-sky-50'
            }`}
          >
            Satisfactory (5)
          </button>
          <button
            onClick={() => setSelectedStatus('GOOD')}
            className={`px-3 py-1.5 border font-bold transition ${
              selectedStatus === 'GOOD' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-emerald-700 border-emerald-300 hover:bg-emerald-50'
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
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama parameter, kode item, atau deskripsi temuan..."
            className="w-full bg-white border border-slate-900 pl-10 pr-4 py-2 text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-900"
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
            className="w-full bg-white border border-slate-900 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 appearance-none cursor-pointer font-medium"
          >
            <option value="ALL">Semua Sub-Domain Governance ({subDomainOptions.length})</option>
            {subDomainOptions.map((domain) => (
              <option key={domain} value={domain}>
                {domain}
              </option>
            ))}
          </select>
          <Filter className="w-3.5 h-3.5 absolute right-3 top-3 text-slate-500 pointer-events-none" />
        </div>
      </div>

      {/* Parameters Table */}
      <div className="bg-white border-2 border-slate-900 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-white font-mono font-black border-b border-slate-900 uppercase tracking-widest text-[11px]">
              <tr>
                <th className="py-3.5 px-4 w-28">Kode Item</th>
                <th className="py-3.5 px-4">Nama Parameter Audit</th>
                <th className="py-3.5 px-4">Sub-Domain Governance</th>
                <th className="py-3.5 px-4 text-center">Hasil Kategori Audit</th>
                <th className="py-3.5 px-4 text-center">Status Temuan</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-800">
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
                      className={`hover:bg-slate-100 transition ${
                        isWeak ? 'bg-rose-50 hover:bg-rose-100' : ''
                      }`}
                    >
                      {/* Code */}
                      <td className="py-3.5 px-4 font-mono font-extrabold text-slate-900">
                        <span className={`px-2 py-0.5 border text-[11px] ${
                          isWeak ? 'bg-rose-600 text-white border-rose-700' : 'bg-slate-100 text-slate-900 border-slate-300'
                        }`}>
                          {param.itemCode}
                        </span>
                      </td>

                      {/* Name */}
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 flex items-center space-x-2">
                          <span>{param.name}</span>
                          {isWeak && (
                            <span className="bg-rose-600 text-white text-[10px] font-black px-1.5 py-0.2 uppercase tracking-wider animate-pulse">
                              Temuan Utama
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 line-clamp-1 mt-0.5">{param.description}</p>
                      </td>

                      {/* SubDomain */}
                      <td className="py-3.5 px-4 text-slate-700 font-medium">
                        <span className="text-[11px] bg-slate-100 px-2 py-1 text-slate-800 border border-slate-300">
                          {param.subDomain}
                        </span>
                      </td>

                      {/* Category Status */}
                      <td className="py-3.5 px-4 text-center">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-black uppercase tracking-wider border ${
                            param.status === 'WEAK'
                              ? 'bg-rose-100 text-rose-800 border-rose-600'
                              : param.status === 'GOOD'
                              ? 'bg-emerald-100 text-emerald-800 border-emerald-600'
                              : 'bg-sky-100 text-sky-800 border-sky-600'
                          }`}
                        >
                          {param.status === 'WEAK' && <ShieldAlert className="w-3 h-3 mr-1" />}
                          {param.status === 'GOOD' && <Check className="w-3 h-3 mr-1 text-emerald-700" />}
                          {param.status === 'SATISFACTORY' && <CheckCircle2 className="w-3 h-3 mr-1 text-sky-700" />}
                          {param.status}
                        </span>
                      </td>

                      {/* Follow up status */}
                      <td className="py-3.5 px-4 text-center font-mono text-[11px]">
                        <span
                          className={`px-2 py-0.5 font-bold ${
                            param.followUpStatus === 'CLOSED'
                              ? 'text-emerald-800 bg-emerald-100 border border-emerald-400'
                              : param.followUpStatus === 'OPEN'
                              ? 'text-rose-800 bg-rose-200 border border-rose-600 font-black animate-pulse'
                              : 'text-amber-800 bg-amber-100 border border-amber-400'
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
                            className="inline-flex items-center space-x-1 px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] uppercase transition shadow-sm border border-rose-400"
                          >
                            <span>Analisis Detail</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => setSelectedParamModal(param)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold border border-slate-300 transition"
                          >
                            <Info className="w-3.5 h-3.5 text-slate-600" />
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
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border-2 border-slate-900 max-w-2xl w-full p-6 space-y-5 shadow-2xl relative">
            <button
              onClick={() => setSelectedParamModal(null)}
              className="absolute top-4 right-4 text-slate-500 hover:text-slate-900 p-1 bg-slate-100 border border-slate-300"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs font-black bg-slate-900 text-white px-2.5 py-1">
                {selectedParamModal.itemCode}
              </span>
              <h3 className="text-base font-black uppercase text-slate-900">{selectedParamModal.name}</h3>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-3 border border-slate-300 font-mono">
              <div>
                <span className="text-slate-500 block text-[10px]">Sub-Domain Governance:</span>
                <span className="text-slate-900 font-bold">{selectedParamModal.subDomain}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Kategori Evaluasi Audit:</span>
                <span className={`font-black ${
                  selectedParamModal.status === 'WEAK' ? 'text-rose-600' : selectedParamModal.status === 'GOOD' ? 'text-emerald-700' : 'text-sky-700'
                }`}>
                  {selectedParamModal.status}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Status Temuan Audit:</span>
                <span className="font-bold text-slate-900">{selectedParamModal.followUpStatus}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">Status Audit Lalu:</span>
                <span className="text-slate-700">{selectedParamModal.lastAuditStatus || 'Satisfactory'}</span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest">Deskripsi Evaluasi</h4>
              <p className="text-xs text-slate-800 leading-relaxed bg-slate-50 p-3 border border-slate-300">
                {selectedParamModal.description}
              </p>
            </div>

            {selectedParamModal.keyFindings && selectedParamModal.keyFindings.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-black text-amber-800 uppercase tracking-widest flex items-center space-x-1">
                  <FileText className="w-3.5 h-3.5" />
                  <span>Temuan / Catatan Auditor:</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-800">
                  {selectedParamModal.keyFindings.map((finding, idx) => (
                    <li key={idx} className="flex items-start space-x-2 bg-amber-50 p-2 border border-amber-300">
                      <span className="text-amber-800 font-bold">•</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {selectedParamModal.recommendations && selectedParamModal.recommendations.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-black text-emerald-800 uppercase tracking-widest flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Rekomendasi / Tindak Lanjut:</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-800">
                  {selectedParamModal.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex items-start space-x-2 bg-emerald-50 p-2 border border-emerald-300 text-emerald-900">
                      <span className="text-emerald-700 font-bold">&rarr;</span>
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedParamModal(null)}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-bold uppercase"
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
