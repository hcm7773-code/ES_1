import React, { useState, useEffect } from 'react';
import { CertificationLevel, EssayGenre, EssaySubmission, EvaluationResult, PromptPreset } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';
import { DEMO_ESSAYS } from '../data/demoEssays';
import {
  PenTool,
  Sparkles,
  Clock,
  FileText,
  Send,
  RefreshCw,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  User,
  Info,
  Save,
  Check
} from 'lucide-react';

interface EssayEditorProps {
  initialPrompt?: PromptPreset | null;
  onSubmitForEvaluation: (submission: EssaySubmission) => void;
  isLoading: boolean;
}

const DRAFT_STORAGE_KEY = 'essay_editor_draft_content';

export const EssayEditor: React.FC<EssayEditorProps> = ({
  initialPrompt,
  onSubmitForEvaluation,
  isLoading,
}) => {
  // Load initial saved draft if present
  const savedDraft = (() => {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();

  const [level, setLevel] = useState<CertificationLevel>(
    initialPrompt?.level || savedDraft?.level || 'intermediate'
  );
  const [genre, setGenre] = useState<EssayGenre>(
    initialPrompt?.genre || savedDraft?.genre || 'narrative'
  );
  const [title, setTitle] = useState<string>(
    initialPrompt?.title || savedDraft?.title || ''
  );
  const [authorName, setAuthorName] = useState<string>(
    savedDraft?.authorName || '王小明'
  );
  const [content, setContent] = useState<string>(
    savedDraft?.content || ''
  );
  const [selectedPrompt, setSelectedPrompt] = useState<PromptPreset | null>(initialPrompt || null);
  const [lastSavedTime, setLastSavedTime] = useState<string | null>(
    savedDraft?.savedAt ? new Date(savedDraft.savedAt).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }) : null
  );

  // Timer
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  useEffect(() => {
    if (initialPrompt) {
      setLevel(initialPrompt.level);
      setGenre(initialPrompt.genre);
      setTitle(initialPrompt.title);
      setSelectedPrompt(initialPrompt);
    }
  }, [initialPrompt]);

  // Auto-save to localStorage with debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (title.trim() || content.trim()) {
        try {
          const now = new Date();
          localStorage.setItem(
            DRAFT_STORAGE_KEY,
            JSON.stringify({
              title,
              authorName,
              level,
              genre,
              content,
              savedAt: now.toISOString(),
            })
          );
          setLastSavedTime(
            now.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' })
          );
        } catch (e) {
          console.error('Failed to auto-save draft:', e);
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [title, authorName, level, genre, content]);

  // Clear draft upon submission
  const clearDraft = () => {
    try {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      setLastSavedTime(null);
    } catch (e) {
      console.error(e);
    }
  };

  // Timer interval
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const currentLevelConfig = CERTIFICATION_LEVELS.find((l) => l.id === level) || CERTIFICATION_LEVELS[1];

  // Real-time word count calculation (excluding spaces/newlines for Chinese)
  const wordCount = content.replace(/\s+/g, '').length;

  const wordCountPercentage = Math.min(
    100,
    Math.round((wordCount / currentLevelConfig.maxWords) * 100)
  );

  const isWordCountValid =
    wordCount >= currentLevelConfig.minWords && wordCount <= currentLevelConfig.maxWords;

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (!isTimerRunning && e.target.value.length > 0) {
      setIsTimerRunning(true);
    }
  };

  const handleLoadDemoEssay = (demoId: string) => {
    const demo = DEMO_ESSAYS.find((d) => d.id === demoId);
    if (demo) {
      setLevel(demo.level);
      setGenre(demo.genre);
      setTitle(demo.title);
      setAuthorName(demo.authorName);
      setContent(demo.content);
      setIsTimerRunning(false);
      setTimerSeconds(180);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      alert('請輸入作文題目！');
      return;
    }
    if (!content.trim() || wordCount < 30) {
      alert('作文篇幅過短，請撰寫至少30字以上再送出評核！');
      return;
    }

    setIsTimerRunning(false);
    clearDraft();
    onSubmitForEvaluation({
      title: title.trim(),
      authorName: authorName.trim() || '考生',
      level,
      genre,
      content: content.trim(),
      promptId: selectedPrompt?.id,
      timeSpentSeconds: timerSeconds,
    });
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Welcome / Status Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-3 border border-amber-500/30">
            <PenTool className="w-3.5 h-3.5" /> 作文檢定作答與即時評核系統
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            線上等級檢定與寫作模擬
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
            選擇目標檢定等級、輸入作文，系統將依據【六向維度規準】進行 AI 智能審查、逐段批改與發放數位證書。
          </p>
        </div>

        {/* Demo Fast-fill Buttons */}
        <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 shrink-0 space-y-2">
          <span className="text-[11px] text-slate-400 font-semibold block">載入優質範本試考：</span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => handleLoadDemoEssay('demo-basic')}
              className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 rounded-lg transition-colors"
            >
              初級範例
            </button>
            <button
              type="button"
              onClick={() => handleLoadDemoEssay('demo-intermediate')}
              className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-300 rounded-lg transition-colors"
            >
              中級範例
            </button>
            <button
              type="button"
              onClick={() => handleLoadDemoEssay('demo-upper')}
              className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-purple-600 hover:text-white text-slate-300 rounded-lg transition-colors"
            >
              中高範例
            </button>
            <button
              type="button"
              onClick={() => handleLoadDemoEssay('demo-advanced')}
              className="px-2.5 py-1 text-xs bg-slate-800 hover:bg-amber-600 hover:text-white text-slate-300 rounded-lg transition-colors"
            >
              高級範例
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Writing Canvas */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Writing Card */}
          <div className="bg-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
            {/* Title & Author Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">
                  作文題目 <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="請輸入作文題目，例如：《雨中的風景》"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 text-white font-semibold text-base sm:text-lg border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 placeholder-slate-600"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-300">
                  考生姓名 / 筆名
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="例如：張小明"
                    className="w-full bg-slate-950 text-white text-sm border border-slate-800 rounded-xl pl-9 pr-3 py-3 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Prompt Prompt / Guidance Card if Selected */}
            {selectedPrompt && (
              <div className="bg-slate-950/90 rounded-xl p-4 border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    <Lightbulb className="w-4 h-4" /> 題目引導與說明：
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedPrompt(null)}
                    className="text-[11px] text-slate-500 hover:text-slate-300"
                  >
                    解除綁定題目
                  </button>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedPrompt.description}</p>
              </div>
            )}

            {/* Essay Textarea Area */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-slate-300">
                    <FileText className="w-4 h-4 text-amber-400" /> 作文正文撰寫區
                  </span>
                  {lastSavedTime && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400/90 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      <Check className="w-3 h-3 text-emerald-400" /> 已自動儲存 ({lastSavedTime})
                    </span>
                  )}
                </div>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5 text-amber-400" /> 計時：{formatTimer(timerSeconds)}
                </span>
              </div>

              <textarea
                required
                rows={16}
                value={content}
                onChange={handleContentChange}
                placeholder="請開始在此撰寫作文全文...（建議隨意分段，AI將自動進行結構分析與逐段優化批改）"
                className="w-full bg-slate-950 text-slate-100 text-sm sm:text-base leading-relaxed p-5 rounded-2xl border border-slate-800 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 placeholder-slate-600 font-serif resize-y"
              />

              {/* Real-time Word Counter & Progress Bar */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">即時字數統計：</span>
                    <strong className="text-xl font-extrabold text-amber-400 font-mono">
                      {wordCount}
                    </strong>
                    <span className="text-slate-500">字</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">目標規範：</span>
                    <span className="font-semibold text-slate-200">
                      {currentLevelConfig.minWords} ~ {currentLevelConfig.maxWords} 字
                    </span>

                    {wordCount > 0 && (
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                          isWordCountValid
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {isWordCountValid ? '字數符合規範' : wordCount < currentLevelConfig.minWords ? '篇幅未達下限' : '篇幅超過上限'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress Visual Bar */}
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      wordCount >= currentLevelConfig.minWords && wordCount <= currentLevelConfig.maxWords
                        ? 'bg-emerald-500'
                        : wordCount > currentLevelConfig.maxWords
                        ? 'bg-rose-500'
                        : 'bg-amber-500'
                    }`}
                    style={{ width: `${wordCountPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Submit Action Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-base sm:text-lg flex items-center justify-center gap-3 shadow-xl shadow-amber-500/20 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin text-slate-950" />
                  <span>AI 評審進行六向維度檢定與批改中...</span>
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 text-slate-950" />
                  <span>送出進行【{currentLevelConfig.name}】AI 評核</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right 1 Column: Level Settings & Rules */}
        <div className="space-y-6">
          {/* Level Selector */}
          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> 選擇檢定等級
            </h3>

            <div className="space-y-2">
              {CERTIFICATION_LEVELS.map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setLevel(lvl.id)}
                  className={`w-full p-3.5 rounded-xl text-left transition-all border ${
                    level === lvl.id
                      ? 'bg-amber-500/10 border-amber-500 text-white shadow-md'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-slate-100">{lvl.name}</span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-amber-400">
                      合格 {lvl.passingScore}分
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{lvl.subTitle}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Genre Selector */}
          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" /> 文章體裁
            </h3>

            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'narrative', name: '記敘文' },
                { id: 'lyric', name: '抒情文' },
                { id: 'argumentative', name: '議論文' },
                { id: 'expository', name: '說明文' },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGenre(g.id as EssayGenre)}
                  className={`p-2.5 rounded-xl text-xs font-bold transition-all border ${
                    genre === g.id
                      ? 'bg-amber-500 text-slate-950 border-amber-500'
                      : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {g.name}
                </button>
              ))}
            </div>
          </div>

          {/* Current Level Criteria Box */}
          <div className="bg-slate-950/90 rounded-2xl p-6 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
              <Info className="w-4 h-4" /> 【{currentLevelConfig.name}】考核要點
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentLevelConfig.focusDescription}
            </p>
            <ul className="space-y-1.5 pt-2 border-t border-slate-800">
              {currentLevelConfig.criteria.map((c, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </form>
    </div>
  );
};
