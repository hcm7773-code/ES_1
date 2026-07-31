import React, { useState } from 'react';
import { PROMPT_PRESETS, CERTIFICATION_LEVELS } from '../data/levels';
import { PromptPreset, CertificationLevel, EssayGenre, EvaluationResult } from '../types';
import { SampleEssaysSearch } from './SampleEssaysSearch';
import { SampleEssay } from '../data/sampleEssays';
import { DailyChallengeWidget } from './DailyChallengeWidget';
import { calculateStreakDays } from '../lib/streak';
import { BookOpen, Sparkles, Filter, CheckCircle2, ArrowRight, Lightbulb, RefreshCw, FileText } from 'lucide-react';

interface PromptBankProps {
  onSelectPrompt: (prompt: PromptPreset) => void;
  portfolio?: EvaluationResult[];
}

export const PromptBank: React.FC<PromptBankProps> = ({ onSelectPrompt, portfolio = [] }) => {
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<string>('all');
  const [selectedGenreFilter, setSelectedGenreFilter] = useState<string>('all');

  // AI Prompt Generator modal states
  const [showAiGenModal, setShowAiGenModal] = useState<boolean>(false);
  const [aiGenLevel, setAiGenLevel] = useState<CertificationLevel>('intermediate');
  const [aiGenGenre, setAiGenGenre] = useState<EssayGenre>('narrative');
  const [aiGenKeyword, setAiGenKeyword] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedCustomPrompt, setGeneratedCustomPrompt] = useState<PromptPreset | null>(null);

  const filteredPrompts = PROMPT_PRESETS.filter((p) => {
    const matchLevel = selectedLevelFilter === 'all' || p.level === selectedLevelFilter;
    const matchGenre = selectedGenreFilter === 'all' || p.genre === selectedGenreFilter;
    return matchLevel && matchGenre;
  });

  const handleGenerateAiPrompt = async () => {
    setIsGenerating(true);
    setGeneratedCustomPrompt(null);
    try {
      const res = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level: aiGenLevel,
          genre: aiGenGenre,
          keyword: aiGenKeyword.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error('命題請求失敗');
      }

      const data = await res.json();
      setGeneratedCustomPrompt(data);
    } catch (err) {
      console.error(err);
      alert('產生題目失敗，請重試或確認網路。');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSelectSampleForPractice = (sample: SampleEssay) => {
    const customPrompt: PromptPreset = {
      id: `sample-practice-${sample.id}`,
      title: `${sample.title} (仿寫觀摩)`,
      level: sample.level,
      genre: sample.genre,
      minWords: Math.max(300, sample.wordCount - 200),
      maxWords: sample.wordCount + 300,
      description: `【範文仿寫模式】${sample.summary}`,
      writingTips: sample.keyTechniques,
      sampleOutlines: sample.paragraphs.map((p) => p.title),
      exemplarExcerpt: sample.paragraphs[0]?.content.slice(0, 60) + '...',
    };
    onSelectPrompt(customPrompt);
  };

  const { currentStreak, isTodayCompleted } = calculateStreakDays(portfolio);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-3 border border-amber-500/30">
            <BookOpen className="w-3.5 h-3.5" /> 作文檢定題庫與出題系統
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            官方歷屆與 AI 智能命題題庫
          </h2>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            挑選適當等級題目應考，或輸入特定情境關鍵字，讓 AI 為您精準生成符合檢定規格的新題目與段落大綱。
          </p>
        </div>

        <button
          onClick={() => setShowAiGenModal(true)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 transition-all shrink-0"
        >
          <Sparkles className="w-4 h-4" /> AI 智能自訂命題
        </button>
      </div>

      {/* Daily Challenge Widget */}
      <DailyChallengeWidget
        onSelectPrompt={onSelectPrompt}
        streakDays={currentStreak}
        isTodayCompleted={isTodayCompleted}
      />

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-slate-400 text-sm font-medium">
            <Filter className="w-4 h-4 text-amber-400" /> 等級篩選：
          </div>
          <select
            value={selectedLevelFilter}
            onChange={(e) => setSelectedLevelFilter(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-amber-500"
          >
            <option value="all">全部檢定等級</option>
            <option value="basic">初級 (1-3年級)</option>
            <option value="intermediate">中級 (4-6年級)</option>
            <option value="upper_intermediate">中高級 (國中階段)</option>
            <option value="advanced">高級 (高中階段)</option>
            <option value="expert">專家級 (大專文學)</option>
          </select>

          <select
            value={selectedGenreFilter}
            onChange={(e) => setSelectedGenreFilter(e.target.value)}
            className="bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-amber-500"
          >
            <option value="all">全部文體</option>
            <option value="narrative">記敘文</option>
            <option value="lyric">抒情文</option>
            <option value="expository">說明文</option>
            <option value="argumentative">議論文</option>
            <option value="practical">應用文</option>
          </select>
        </div>

        <div className="text-xs text-slate-400">
          共收錄 <span className="text-amber-400 font-bold">{filteredPrompts.length}</span> 道題庫題目
        </div>
      </div>

      {/* Grid of Prompts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPrompts.map((prompt) => {
          const levelInfo = CERTIFICATION_LEVELS.find((l) => l.id === prompt.level);
          return (
            <div
              key={prompt.id}
              className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 hover:border-amber-500/40 transition-all shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold text-white bg-gradient-to-r ${levelInfo?.gradient || 'from-blue-500 to-indigo-600'}`}>
                    {levelInfo?.name || prompt.level}
                  </span>
                  <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md font-medium">
                    {prompt.genre === 'narrative' ? '記敘文' : prompt.genre === 'lyric' ? '抒情文' : prompt.genre === 'argumentative' ? '議論文' : '綜合文體'} · {prompt.minWords}~{prompt.maxWords}字
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">《{prompt.title}》</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">{prompt.description}</p>

                {/* Sample Outlines */}
                <div className="bg-slate-950/60 rounded-xl p-3.5 border border-slate-800/80 mb-4 space-y-2">
                  <div className="text-xs font-semibold text-amber-400 flex items-center gap-1">
                    <Lightbulb className="w-3.5 h-3.5" /> 建議結構與段落大綱：
                  </div>
                  <ul className="space-y-1">
                    {prompt.sampleOutlines.map((outline, idx) => (
                      <li key={idx} className="text-xs text-slate-400 flex items-start gap-1.5">
                        <span className="text-amber-500 font-bold shrink-0">•</span>
                        <span>{outline}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {prompt.exemplarExcerpt && (
                  <div className="text-xs italic text-amber-200/80 bg-amber-950/30 border border-amber-800/30 p-3 rounded-lg mb-4">
                    佳句示範：「{prompt.exemplarExcerpt}」
                  </div>
                )}
              </div>

              <button
                onClick={() => onSelectPrompt(prompt)}
                className="w-full mt-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/10"
              >
                <span>選用此題目應考</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Sample Essays Search & Model Essay Inspection */}
      <SampleEssaysSearch onSelectSampleForPractice={handleSelectSampleForPractice} />

      {/* AI Custom Prompt Generator Modal */}
      {showAiGenModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h3 className="text-lg font-bold text-white">AI 智能命題生成器</h3>
              </div>
              <button
                onClick={() => setShowAiGenModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">目標檢定等級</label>
                <select
                  value={aiGenLevel}
                  onChange={(e) => setAiGenLevel(e.target.value as CertificationLevel)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2.5 text-sm"
                >
                  <option value="basic">初級 (國小低中年級)</option>
                  <option value="intermediate">中級 (國小高年級)</option>
                  <option value="upper_intermediate">中高級 (國中階段)</option>
                  <option value="advanced">高級 (高中階段)</option>
                  <option value="expert">專家級 (大專文學)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">目標文體</label>
                <select
                  value={aiGenGenre}
                  onChange={(e) => setAiGenGenre(e.target.value as EssayGenre)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2.5 text-sm"
                >
                  <option value="narrative">記敘文</option>
                  <option value="lyric">抒情文</option>
                  <option value="argumentative">議論文</option>
                  <option value="expository">說明文</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">指定主題關鍵字 (選填)</label>
                <input
                  type="text"
                  placeholder="例如：挫折與成長、極端氣候、時光的留痕"
                  value={aiGenKeyword}
                  onChange={(e) => setAiGenKeyword(e.target.value)}
                  className="w-full bg-slate-800 text-slate-100 border border-slate-700 rounded-lg p-2.5 text-sm placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                disabled={isGenerating}
                onClick={handleGenerateAiPrompt}
                className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> AI 出題中...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> 開始 AI 智能構思題目
                  </>
                )}
              </button>
            </div>

            {/* Generated Custom Prompt Display */}
            {generatedCustomPrompt && (
              <div className="mt-6 p-4 bg-slate-950 rounded-xl border border-amber-500/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-400 font-bold">生成結果：</span>
                  <span className="text-xs text-slate-400">{generatedCustomPrompt.minWords}~{generatedCustomPrompt.maxWords} 字</span>
                </div>
                <h4 className="text-lg font-bold text-white">《{generatedCustomPrompt.title}》</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{generatedCustomPrompt.description}</p>
                
                <div className="text-xs text-slate-400 space-y-1">
                  <p className="font-semibold text-slate-200">段落建議：</p>
                  {generatedCustomPrompt.sampleOutlines?.map((o, i) => (
                    <p key={i}>• {o}</p>
                  ))}
                </div>

                <button
                  onClick={() => {
                    onSelectPrompt(generatedCustomPrompt);
                    setShowAiGenModal(false);
                  }}
                  className="w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> 使用此生成題目進行檢定
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
