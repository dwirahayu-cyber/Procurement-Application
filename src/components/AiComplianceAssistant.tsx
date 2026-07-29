import React, { useState } from 'react';
import { Bot, Send, Sparkles, User, ShieldCheck, AlertCircle, RefreshCw, FileSearch, Building2 } from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AiComplianceAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'assistant',
      text: 'Halo! Saya Asisten Audit Compliance & Pengadaan Sinarmas Mining. Saya siap membantu Anda menganalisis Laporan Audit Internal Pengadaan Semester II 2025, mengecek aturan KBLI vendor, atau menyusun rekomendasi mitigasi risiko perizinan (SBUJK/IUJP). Silakan tanyakan apa saja!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const suggestedPrompts = [
    'Rangkum temuan Item 20 (Legality Document)',
    'Persyaratan SBUJK untuk Pekerjaan Risiko Tinggi',
    'Ketidaksesuaian KBLI Catering PT CAS Catering',
    'Bagaimana integrasi hard-block KBLI di SAP?'
  ];

  const handleSendMessage = async (queryText?: string) => {
    const messageToSend = queryText || inputQuery;
    if (!messageToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      sender: 'user',
      text: messageToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setLoading(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageToSend })
      });

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const botMsg: ChatMessage = {
        sender: 'assistant',
        text: data.text || 'Maaf, terjadi kesalahan saat memproses jawaban dari AI.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error('AI Chat Error:', err);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'assistant',
          text: `⚠️ Maaf, terjadi hambatan koneksi AI: ${err.message || 'Silakan coba beberapa saat lagi.'}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 border border-amber-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30 shrink-0">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <span>Asisten AI Audit &amp; Compliance KBLI</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Gemini 3.6 Flash
              </span>
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl">
              Konsultasikan regulasi KBLI pertambangan, aturan RKPLH/RK3L, analisis risiko legalitas vendor, atau draf rekomendasi kebijakan pengadaan secara otomatis.
            </p>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[580px]">
        {/* Chat Messages Log */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 scrollbar-thin">
          {messages.map((msg, idx) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                    isUser
                      ? 'bg-slate-800 text-amber-400 border-slate-700'
                      : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-2xl rounded-2xl p-4 text-xs leading-relaxed space-y-1 shadow-sm ${
                    isUser
                      ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none'
                      : 'bg-slate-950/80 text-slate-200 border border-slate-800 rounded-tl-none'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                  <span
                    className={`block text-[10px] text-right font-mono mt-1 ${
                      isUser ? 'text-slate-900/70' : 'text-slate-500'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-3 text-xs text-amber-400 animate-pulse">
              <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center">
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
              <span className="bg-slate-950 px-3 py-2 rounded-xl border border-slate-800 text-slate-300">
                Menganalisis database audit &amp; aturan KBLI Sinarmas Mining...
              </span>
            </div>
          )}
        </div>

        {/* Suggested Quick Questions */}
        <div className="px-6 py-2 bg-slate-950/60 border-t border-slate-800/80 flex flex-wrap gap-2 text-xs">
          <span className="text-[11px] text-slate-400 self-center font-medium">Contoh Pertanyaan:</span>
          {suggestedPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition text-[11px]"
            >
              💡 {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-3"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Tanyakan analisis audit, aturan KBLI, atau rekomendasi CAPA..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="px-5 py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs rounded-xl transition flex items-center space-x-1.5 shadow-md shrink-0"
            >
              <span>Kirim</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
