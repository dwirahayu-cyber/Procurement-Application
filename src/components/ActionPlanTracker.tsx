import React, { useState } from 'react';
import { ACTION_PLAN_ITEMS } from '../data/auditData';
import { ActionPlanItem } from '../types';
import { FileText, CheckCircle2, Clock, UserCheck, Plus, Calendar, AlertCircle, ShieldCheck, Check, Edit3, Trash2 } from 'lucide-react';

export const ActionPlanTracker: React.FC = () => {
  const [actionItems, setActionItems] = useState<ActionPlanItem[]>(ACTION_PLAN_ITEMS);
  const [showAddForm, setShowAddForm] = useState(false);

  // New item form state
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [newDeadline, setNewDeadline] = useState('2025-10-31');
  const [newPriority, setNewPriority] = useState<'HIGH' | 'CRITICAL' | 'MEDIUM'>('HIGH');

  const handleUpdateProgress = (id: string, newProgress: number) => {
    setActionItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const updatedStatus = newProgress === 100 ? 'COMPLETED' : newProgress > 0 ? 'IN_PROGRESS' : 'NOT_STARTED';
          return { ...item, progress: newProgress, status: updatedStatus };
        }
        return item;
      })
    );
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newOwner) return;

    const newItem: ActionPlanItem = {
      id: `ACT-0${actionItems.length + 1}`,
      pillarNumber: actionItems.length + 1,
      title: newTitle,
      category: 'VENDOR_CLEANUP',
      targetAudience: 'Procurement Ops Team',
      description: newDescription,
      owner: newOwner,
      deadline: newDeadline,
      progress: 0,
      priority: newPriority,
      status: 'NOT_STARTED',
      deliverables: ['Berita Acara Execution', 'Monitoring KPI Compliance']
    };

    setActionItems([...actionItems, newItem]);
    setShowAddForm(false);
    setNewTitle('');
    setNewDescription('');
    setNewOwner('');
  };

  return (
    <div className="space-y-8">
      {/* Top Banner Header */}
      <div className="bg-white border-2 border-slate-900 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono bg-blue-600 text-white font-black uppercase tracking-widest px-2.5 py-0.5">
            Mandatory Governance Protocol
          </span>
          <h2 className="text-xl font-black uppercase tracking-tight text-slate-900 mt-2 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-slate-900" />
            <span>Action Plan CAPA (Corrective &amp; Preventive Action)</span>
          </h2>
          <p className="text-xs text-slate-700 mt-1 max-w-3xl leading-relaxed">
            Empat pilar tindakan wajib yang harus dieksekusi oleh Category Specialist, SIPM, dan Tim IT Systems untuk menghapus paparan risiko hukum pada pengadaan Semester II 2025.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="shrink-0 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5 border border-slate-900 shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Task CAPA</span>
        </button>
      </div>

      {/* Add New CAPA Item Form */}
      {showAddForm && (
        <form onSubmit={handleAddItem} className="bg-white border-2 border-slate-900 p-5 space-y-4 shadow-sm">
          <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 flex items-center space-x-2 border-b border-slate-200 pb-2">
            <Plus className="w-4 h-4 text-blue-600" />
            <span>Tambah Inisiatif Tindak Lanjut Audit Baru</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
            <div>
              <label className="text-slate-900 font-bold block mb-1">Judul Inisiatif CAPA</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Misal: Sosialisasi Penilaian KBLI 2025 untuk Vendor Alat Berat"
                className="w-full bg-slate-50 border border-slate-900 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div>
              <label className="text-slate-900 font-bold block mb-1">Penanggung Jawab (Owner)</label>
              <input
                type="text"
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                placeholder="Misal: CS Heavy Equipment / Lead SIPM"
                className="w-full bg-slate-50 border border-slate-900 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-slate-900 font-bold block mb-1">Deskripsi &amp; Scope Pekerjaan</label>
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Rincian tindakan korektif..."
                className="w-full bg-slate-50 border border-slate-900 px-3 py-2 text-slate-900 h-20 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="text-slate-900 font-bold block mb-1">Target Tenggat Waktu (Deadline)</label>
              <input
                type="date"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                className="w-full bg-slate-50 border border-slate-900 px-3 py-2 text-slate-900 font-mono focus:outline-none"
              />
            </div>

            <div>
              <label className="text-slate-900 font-bold block mb-1">Tingkat Prioritas Risiko</label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-900 px-3 py-2 text-slate-900 font-mono focus:outline-none"
              >
                <option value="CRITICAL">CRITICAL (High Risk Legal)</option>
                <option value="HIGH">HIGH (Standard Audit)</option>
                <option value="MEDIUM">MEDIUM (Operational Routine)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-slate-100 text-slate-800 text-xs font-bold uppercase border border-slate-300"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider"
            >
              Simpan Task CAPA
            </button>
          </div>
        </form>
      )}

      {/* Action Plan Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {actionItems.map((item) => {
          const isCompleted = item.status === 'COMPLETED';
          const isCritical = item.priority === 'CRITICAL';

          return (
            <div
              key={item.id}
              className={`bg-white border-2 p-6 flex flex-col justify-between space-y-4 shadow-sm hover:border-slate-900 transition ${
                isCritical ? 'border-rose-600 bg-rose-50/20' : 'border-slate-900'
              }`}
            >
              <div className="space-y-3">
                {/* Header Row */}
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 bg-slate-900 text-white flex items-center justify-center font-mono font-black text-xs">
                      #{item.pillarNumber}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 bg-slate-100 text-slate-900 border border-slate-300">
                      {item.id}
                    </span>
                    {isCritical && (
                      <span className="text-[10px] font-mono font-black px-2 py-0.5 bg-rose-600 text-white uppercase tracking-wider">
                        CRITICAL
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[10px] font-mono font-black px-2.5 py-1 uppercase tracking-wider border ${
                      isCompleted
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-600'
                        : item.status === 'IN_PROGRESS'
                        ? 'bg-sky-100 text-sky-800 border-sky-600'
                        : 'bg-slate-100 text-slate-800 border-slate-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Title and Audience */}
                <div>
                  <h3 className="text-base font-black text-slate-900 leading-snug">{item.title}</h3>
                  <span className="text-[11px] text-blue-700 font-bold block mt-0.5 font-mono">
                    Sasaran Tim: {item.targetAudience}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-800 leading-relaxed bg-slate-50 p-3 border border-slate-300 font-sans">
                  {item.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-700 block">Deliverables / Output Wajib:</span>
                  <div className="space-y-1">
                    {item.deliverables.map((d, i) => (
                      <div key={i} className="flex items-center space-x-2 text-xs text-slate-800 font-medium">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Row & Progress Slider */}
              <div className="pt-4 border-t border-slate-200 space-y-3 font-mono">
                <div className="grid grid-cols-2 text-xs text-slate-700 gap-2">
                  <div className="flex items-center space-x-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-slate-600" />
                    <span className="truncate">Owner: <strong className="text-slate-900 font-bold">{item.owner}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5 justify-end">
                    <Calendar className="w-3.5 h-3.5 text-slate-600" />
                    <span>Target: <strong className="text-slate-900 font-bold">{item.deadline}</strong></span>
                  </div>
                </div>

                {/* Progress Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-600 font-sans font-bold">Progres Penyelesaian CAPA:</span>
                    <span className="font-mono font-black text-slate-900">{item.progress}%</span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={item.progress}
                    onChange={(e) => handleUpdateProgress(item.id, parseInt(e.target.value))}
                    className="w-full accent-slate-900 bg-slate-200 h-2 cursor-pointer border border-slate-400"
                  />

                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>0% (Not Started)</span>
                    <span>50% (Implementation)</span>
                    <span>100% (Verified Closed)</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
