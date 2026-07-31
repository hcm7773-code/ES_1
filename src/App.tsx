import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { EssayEditor } from './components/EssayEditor';
import { EvaluationReport } from './components/EvaluationReport';
import { LevelGuide } from './components/LevelGuide';
import { PromptBank } from './components/PromptBank';
import { Portfolio } from './components/Portfolio';
import { EssaySubmission, EvaluationResult, PromptPreset, CertificationLevel } from './types';
import { generateFallbackEvaluation } from './lib/fallbackEvaluator';

export default function App() {
  const [activeTab, setActiveTab] = useState<'editor' | 'levels' | 'prompts' | 'portfolio'>('editor');
  const [selectedPrompt, setSelectedPrompt] = useState<PromptPreset | null>(null);
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Theme state ('dark' | 'light')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('essay_app_theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('essay_app_theme', theme);
    } catch (e) {
      console.error('Save theme to localStorage failed:', e);
    }
    if (theme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Portfolio local persistence
  const [portfolio, setPortfolio] = useState<EvaluationResult[]>(() => {
    try {
      const saved = localStorage.getItem('essay_certification_portfolio');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('essay_certification_portfolio', JSON.stringify(portfolio));
    } catch (e) {
      console.error('Save to localStorage failed:', e);
    }
  }, [portfolio]);

  // Handle essay submission to Express /api/evaluate endpoint or static fallback
  const handleSubmitForEvaluation = async (submission: EssaySubmission) => {
    setIsLoading(true);
    setCurrentEvaluation(null);

    try {
      const res = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });

      if (!res.ok) {
        throw new Error(`Server status ${res.status}`);
      }

      const evalResult: EvaluationResult = await res.json();
      setCurrentEvaluation(evalResult);
    } catch (err: any) {
      console.warn('API Evaluation endpoint unavailable, using static intelligent evaluation fallback:', err);
      // Fallback for static hosting (e.g., GitHub Pages)
      const fallbackResult = generateFallbackEvaluation(submission);
      setCurrentEvaluation(fallbackResult);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveToPortfolio = (evalItem: EvaluationResult) => {
    if (!portfolio.some((p) => p.id === evalItem.id)) {
      setPortfolio([evalItem, ...portfolio]);
    }
  };

  const handleDeleteRecord = (id: string) => {
    setPortfolio(portfolio.filter((p) => p.id !== id));
  };

  const handleSelectPromptFromBank = (prompt: PromptPreset) => {
    setSelectedPrompt(prompt);
    setCurrentEvaluation(null);
    setActiveTab('editor');
  };

  const handleSelectLevelToTest = (levelId: CertificationLevel) => {
    setSelectedPrompt({
      id: `custom-${levelId}`,
      title: '',
      level: levelId,
      genre: 'narrative',
      description: '',
      writingTips: [],
      minWords: 300,
      maxWords: 600,
      sampleOutlines: [],
    });
    setCurrentEvaluation(null);
    setActiveTab('editor');
  };

  const handleSelectEvaluationFromPortfolio = (evalItem: EvaluationResult) => {
    setCurrentEvaluation(evalItem);
    setActiveTab('editor');
  };

  const isCurrentSaved = currentEvaluation
    ? portfolio.some((p) => p.id === currentEvaluation.id)
    : false;

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased selection:bg-amber-500 selection:text-slate-950 transition-colors ${
      theme === 'light' ? 'bg-slate-50 text-slate-800' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
        }}
        certificateCount={portfolio.filter((p) => p.isPassed).length}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main View Router */}
      <main className="flex-1 pb-16">
        {activeTab === 'editor' && (
          <>
            {currentEvaluation ? (
              <EvaluationReport
                evaluation={currentEvaluation}
                onReTest={() => {
                  setCurrentEvaluation(null);
                }}
                onSaveToPortfolio={handleSaveToPortfolio}
                isSaved={isCurrentSaved}
              />
            ) : (
              <EssayEditor
                initialPrompt={selectedPrompt}
                onSubmitForEvaluation={handleSubmitForEvaluation}
                isLoading={isLoading}
              />
            )}
          </>
        )}

        {activeTab === 'levels' && (
          <LevelGuide onSelectLevelToTest={handleSelectLevelToTest} />
        )}

        {activeTab === 'prompts' && (
          <PromptBank onSelectPrompt={handleSelectPromptFromBank} portfolio={portfolio} />
        )}

        {activeTab === 'portfolio' && (
          <Portfolio
            portfolio={portfolio}
            onDeleteRecord={handleDeleteRecord}
            onSelectEvaluation={handleSelectEvaluationFromPortfolio}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800/80 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-amber-400">華語作文分級檢定系統</span>
            <span className="text-slate-600">|</span>
            <span>初級 · 中級 · 中高級 · 高級 · 專家級</span>
          </div>
          <p className="text-slate-500">
            © 2026 華語作文評核委員會 · AI 智能多維度極致審查與數位證書發放
          </p>
        </div>
      </footer>
    </div>
  );
}
