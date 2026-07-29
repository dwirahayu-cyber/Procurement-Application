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
      <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono text-amber-400 font-bold uppercase tracking-wider bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
            Mandatory Governance Protocol
          </span>
          <h2 className="text-lg font-bold text-white mt-1.5 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-amber-400" />
            <span>Action Plan CAPA (Corrective &amp; Preventive Action)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            Empat pilar tindakan wajib yang harus dieksekusi oleh Category Specialist, SIPM, dan Tim IT Systems untuk menghapus paparan risiko hukum pada pengadaan Semester II 2025.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="shrink-0 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition flex items-center space-x-1.5 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Task CAPA</span>
        </button>
      </div>

      {/* Add New CAPA Item Form */}
      {showAddForm && (
        <form onSubmit={handleAddItem} className="bg-slate-900 border border-amber-500/40 p-5 rounded-xl space-y-4 animate-in fade-in">
          <h3 className="text-sm font-bold text-white flex items-center space-x-2">
            <Plus className="w-4 h-4 text-amber-400" />
            <span>Tambah Inisiatif Tindak Lanjut Audit Baru</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="text-slate-300 block mb-1">Judul Inisiatif CAPA</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Misal: Sosialisasi Penilaian KBLI 2025 untuk Vendor Alat Berat"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white"
                required
              />
            </div>

            <div>
              <label className="text-slate-300 block mb-1">Penanggung Jawab (Owner)</label>
              <input
                type="text"
                value={newOwner}
                onChange={(e) => setNewOwner(e.target.value)}
                placeholder="Misal: CS Heavy Equipment / Lead SIPM"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-slate-300 block mb-1">Deskripsi &amp; Scope Pekerjaan</label>
              <textarea
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Rincian tindakan korektif..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white h-20"
              />
            </div>

            <div>
              <label className="text-slate-300 block mb-1">Target Tenggat Waktu (Deadline)</label>
              <input
                type="date"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white"
              />
            </div>

            <div>
              <label className="text-slate-300 block mb-1">Tingkat Prioritas Risiko</label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white"
              >
                <option value="CRITICAL">CRITICAL (High Risk Legal)</option>
                <option value="HIGH">HIGH (Standard Audit)</option>
                <option value="MEDIUM">MEDIUM (Operational Routine)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 bg-slate-800 text-slate-300 text-xs rounded-lg"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg"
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
              className={`bg-slate-900/90 border rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-sm hover:border-slate-700 transition ${
                isCritical ? 'border-rose-900/40 bg-gradient-to-b from-slate-900 to-slate-950' : 'border-slate-800'
              }`}
            >
              <div className="space-y-3">
                {/* Header Row */}
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center font-mono font-bold text-xs border border-amber-500/30">
                      #{item.pillarNumber}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {item.id}
                    </span>
                    {isCritical && (
                      <span className="text-[10px] font-mono font-extrabold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/40 uppercase">
                        CRITICAL
                      </span>
                    )}
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full border uppercase ${
                      isCompleted
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : item.status === 'IN_PROGRESS'
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Title and Audience */}
                <div>
                  <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
                  <span className="text-[11px] text-amber-400 font-medium block mt-0.5">
                    Sasaran Tim: {item.targetAudience}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-800">
                  {item.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-slate-400 block">Deliverables / Output Wajib:</span>
                  <div className="space-y-1">
                    {item.deliverables.map((d, i) => (
                      <div key={i} className="flex items-center space-x-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer Row & Progress Slider */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="grid grid-cols-2 text-xs text-slate-400 gap-2">
                  <div className="flex items-center space-x-1.5">
                    <UserCheck className="w-3.5 h-3.5 text-slate-500" />
                    <span className="truncate">Owner: <strong className="text-slate-200">{item.owner}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5 justify-end">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>Target: <strong className="text-amber-300 font-mono">{item.deadline}</strong></span>
                  </div>
                </div>

                {/* Progress Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Progres Penyelesaian CAPA:</span>
                    <span className="font-mono font-bold text-amber-400">{item.progress}%</span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={item.progress}
                    onChange={(e) => handleUpdateProgress(item.id, parseInt(e.target.value))}
                    className="w-full accent-amber-500 bg-slate-800 h-2 rounded-lg cursor-pointer"
                  />

                  <div className="flex justify-between text-[10px] text-slate-500">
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
