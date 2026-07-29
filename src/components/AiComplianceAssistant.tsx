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
      <div className="bg-white border-2 border-slate-900 p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start space-x-3">
          <div className="p-3 bg-blue-600 text-white shrink-0 border border-blue-700">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base font-black uppercase tracking-wider text-slate-900 flex items-center space-x-2">
              <span>Asisten AI Audit &amp; Compliance KBLI</span>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-white font-bold">
                Gemini 3.6 Flash
              </span>
            </h2>
            <p className="text-xs text-slate-700 mt-1 max-w-2xl leading-relaxed">
              Konsultasikan regulasi KBLI pertambangan, aturan RKPLH/RK3L, analisis risiko legalitas vendor, atau draf rekomendasi kebijakan pengadaan secara otomatis.
            </p>
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="bg-white border-2 border-slate-900 shadow-md flex flex-col h-[580px]">
        {/* Chat Messages Log */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4 font-sans text-xs">
          {messages.map((msg, idx) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={idx}
                className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 flex items-center justify-center shrink-0 border ${
                    isUser
                      ? 'bg-blue-600 text-white border-blue-700'
                      : 'bg-slate-900 text-white border-slate-900'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div
                  className={`max-w-2xl p-4 text-xs leading-relaxed space-y-1 ${
                    isUser
                      ? 'bg-blue-600 text-white font-medium border border-blue-700'
                      : 'bg-slate-50 text-slate-900 border border-slate-300'
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                  <span
                    className={`block text-[10px] text-right font-mono mt-1 ${
                      isUser ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center space-x-3 text-xs text-blue-700 font-mono font-bold animate-pulse">
              <div className="w-8 h-8 bg-slate-900 text-white flex items-center justify-center border border-slate-900">
                <RefreshCw className="w-4 h-4 animate-spin text-white" />
              </div>
              <span className="bg-slate-100 px-3 py-2 border border-slate-300 text-slate-800">
                Menganalisis database audit &amp; aturan KBLI Sinarmas Mining...
              </span>
            </div>
          )}
        </div>

        {/* Suggested Quick Questions */}
        <div className="px-6 py-2.5 bg-slate-100 border-t border-slate-300 flex flex-wrap gap-2 text-xs font-mono">
          <span className="text-[11px] text-slate-600 font-bold self-center uppercase">Contoh Pertanyaan:</span>
          {suggestedPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              className="px-2.5 py-1 bg-white hover:bg-slate-200 text-slate-900 font-bold border border-slate-400 transition text-[11px]"
            >
              💡 {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-900">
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
              className="flex-1 bg-white border border-slate-900 px-4 py-3 text-xs text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !inputQuery.trim()}
              className="px-5 py-3 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5 shrink-0 border border-slate-900"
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
