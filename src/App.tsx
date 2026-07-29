import React, { useState } from 'react';
import { Header } from './components/Header';
import { ExecutiveSummary } from './components/ExecutiveSummary';
import { ParameterMatrix } from './components/ParameterMatrix';
import { LegalityDeepDive } from './components/LegalityDeepDive';
import { ActionPlanTracker } from './components/ActionPlanTracker';
import { AiComplianceAssistant } from './components/AiComplianceAssistant';
import { AuditReportViewer } from './components/AuditReportViewer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('summary');

  const handlePrintReport = () => {
    setActiveTab('memo-doc');
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onPrintReport={handlePrintReport}
      />

      {/* Main Page Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'summary' && (
          <ExecutiveSummary setActiveTab={setActiveTab} />
        )}

        {activeTab === 'parameters' && (
          <ParameterMatrix
            onSelectLegalityDeepDive={() => setActiveTab('legality')}
          />
        )}

        {activeTab === 'legality' && <LegalityDeepDive />}

        {activeTab === 'actions' && <ActionPlanTracker />}

        {activeTab === 'ai-assistant' && <AiComplianceAssistant />}

        {activeTab === 'memo-doc' && (
          <AuditReportViewer onPrintReport={handlePrintReport} />
        )}
      </main>

      {/* Corporate Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2025-2026 Sinarmas Mining - Governance &amp; Compliance Procurement Operations.</p>
          <div className="flex items-center space-x-4">
            <span>Semester II 2025 Audit</span>
            <span>•</span>
            <span>Document Ref: SMM/AUD/PROC/2025/H2</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
