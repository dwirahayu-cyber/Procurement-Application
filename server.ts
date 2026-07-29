import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client lazily or gracefully
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Health Check API
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// AI Compliance Chat Assistant Route
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();

    const systemInstruction = `Anda adalah Asisten Audit Compliance & Pengadaan Sinarmas Mining (Governance & Compliance Procurement Team).
Anda memberikan saran profesional, jawaban kepatuhan KBLI, analisis risiko pengadaan (RKPLH/RK3L), dan rekomendasi tindak lanjut (CAPA) berdasarkan Laporan Audit Internal Pengadaan Semester II 2025.

Latar Belakang Audit:
- Total Parameter: 22 parameter (21 Good/Satisfactory, 1 Weak: Business Permit & Legality Document).
- Temuan Utama:
  * RKPLH (20.A): 29 sampel, 3 pengadaan (10%) KBLI NIB tidak sesuai riil lapangan (mis. PT Lintech Duta Pratama, PT Cahaya Anugrah Sarana Catering).
  * RK3L Pekerjaan Risiko Tinggi A & B1 (20.B): 42 sampel, 21 pengadaan (55%) ketidaksesuaian perizinan khusus seperti SBUJK dan IUJP (mis. CV Bukit Harta Agung belum melampirkan SBUJK).
  * Parameter closed/baik: Surrogate, Cost Saving, Direct Appointment, Direct Selection, Tender.
- Action Plan Mandatory:
  1. Validasi KBLI sebelum sourcing oleh Category Specialist & SIPM.
  2. Pembersihan legalitas khusus (SBUJK CV Bukit Harta Agung, perubahan nama Catering).
  3. Digitalisasi kontrol validasi KBLI di iSourcing & SAP.
  4. Audit berkala SIPM Vendor Master Data per 6 bulan.

Berikan jawaban yang lugas, profesional, terstruktur, berbasis data audit Sinarmas Mining, dan ramah pengguna. Gunakan Bahasa Indonesia.`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.3,
      },
    });

    // Send the user message
    const response = await chat.sendMessage({ message });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini Chat Error:", err);
    res.status(500).json({
      error: err.message || "Failed to process AI chat request",
    });
  }
});

// AI KBLI & Permit Verification Helper Route
app.post("/api/gemini/verify-kbli", async (req, res) => {
  try {
    const { vendorName, kbliCode, scopeOfWork, riskLevel } = req.body;
    if (!scopeOfWork) {
      return res.status(400).json({ error: "Scope of work is required" });
    }

    const ai = getGeminiClient();

    const prompt = `Analisis Kesesuaian KBLI dan Legalitas Vendor Pengadaan Sinarmas Mining:
Nama Vendor: ${vendorName || "Vendor"}
Kode KBLI Terdaftar: ${kbliCode || "Tidak Dicantumkan"}
Deskripsi Pekerjaan di Lapangan: ${scopeOfWork}
Kategori Risiko Pekerjaan (RK3L/RKPLH): ${riskLevel || "High Risk / General"}

Berikan evaluasi kelayakan:
1. Kesesuaian KBLI dengan pekerjaan riil (Sesuai / Mismatch)
2. Perizinan Tambahan yang Wajib Ada (misalnya SBUJK untuk Konstruksi, IUJP untuk Jasa Pertambangan, Sertifikasi K3, Izin Catering/Sanitasi)
3. Rekomendasi Tindakan untuk Category Specialist (CS) dan SIPM
4. Tingkat Risiko Kepatuhan Hukum (Low / Medium / High / Critical)`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: "Anda adalah pakar KBLI 2020/2025 dan Legalitas Pengadaan Sektor Pertambangan Indonesia.",
        temperature: 0.2,
      },
    });

    res.json({ analysis: response.text });
  } catch (err: any) {
    console.error("KBLI Verification Error:", err);
    res.status(500).json({
      error: err.message || "Failed to verify KBLI compliance",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server started on http://0.0.0.0:${PORT}`);
  });
}

startServer();
