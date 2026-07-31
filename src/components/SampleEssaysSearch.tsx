import React, { useState } from 'react';
import { SAMPLE_ESSAYS, SampleEssay } from '../data/sampleEssays';
import { CERTIFICATION_LEVELS } from '../data/levels';
import {
  Search,
  BookOpen,
  Award,
  Sparkles,
  Layers,
  FileText,
  X,
  CheckCircle2,
  ArrowRight,
  Filter,
  Eye,
  Bookmark,
  Lightbulb,
  Copy,
  Check
} from 'lucide-react';

interface SampleEssaysSearchProps {
  onSelectSampleForPractice?: (sample: SampleEssay) => void;
}

export const SampleEssaysSearch: React.FC<SampleEssaysSearchProps> = ({
  onSelectSampleForPractice,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [activeSampleModal, setActiveSampleModal] = useState<SampleEssay | null>(null);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  // Filter logic
  const filteredEssays = SAMPLE_ESSAYS.filter((essay) => {
    const matchSearch =
      !searchTerm.trim() ||
      essay.title.includes(searchTerm) ||
      essay.summary.includes(searchTerm) ||
      essay.fullText.includes(searchTerm) ||
      essay.keywords.some((kw) => kw.includes(searchTerm)) ||
      essay.recommendedVocabulary.some((v) => v.includes(searchTerm));

    const matchLevel = selectedLevel === 'all' || essay.level === selectedLevel;
    const matchGenre = selectedGenre === 'all' || essay.genre === selectedGenre;

    return matchSearch && matchLevel && matchGenre;
  });

  const handleCopyFullText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4 text-amber-400" /> 全國檢定名家範文與結構解析庫
          </div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            範文檢索與段落結構解析
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            輸入關鍵字搜尋標竿範文，觀摩高分段落大綱、寫作技巧與修辭用語
          </p>
        </div>

        {/* Quick Search Count */}
        <div className="text-xs text-slate-400 bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 shrink-0">
          共收錄 <span className="text-amber-400 font-bold">{SAMPLE_ESSAYS.length}</span> 篇高分檢定範文
        </div>
      </div>

      {/* Search Bar & Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        {/* Search Input */}
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜尋關鍵字、題目、名言、如「挫折」、「科技」、「風景」..."
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl pl-10 pr-4 py-2.5 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Level Select */}
        <div className="sm:col-span-3">
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl px-3 py-2.5 border border-slate-800 focus:outline-none focus:border-amber-500"
          >
            <option value="all">所有檢定等級</option>
            <option value="basic">初級</option>
            <option value="intermediate">中級</option>
            <option value="upper_intermediate">中高級</option>
            <option value="advanced">高級</option>
            <option value="expert">專家級</option>
          </select>
        </div>

        {/* Genre Select */}
        <div className="sm:col-span-3">
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full bg-slate-950 text-slate-200 text-xs rounded-xl px-3 py-2.5 border border-slate-800 focus:outline-none focus:border-amber-500"
          >
            <option value="all">所有文章體裁</option>
            <option value="narrative">記敘文</option>
            <option value="lyric">抒情文</option>
            <option value="argumentative">議論文</option>
            <option value="expository">說明文</option>
          </select>
        </div>
      </div>

      {/* Suggested Hot Keywords */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="text-slate-400 font-medium">熱門題材標籤：</span>
        {['風景', '挫折', '科技', '四季', '靈魂', '同溫層'].map((tag) => (
          <button
            key={tag}
            onClick={() => setSearchTerm(tag)}
            className={`px-2.5 py-1 rounded-lg border text-[11px] transition-colors ${
              searchTerm === tag
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            #{tag}
          </button>
        ))}
      </div>

      {/* Essays Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredEssays.map((essay) => {
          const levelInfo =
            CERTIFICATION_LEVELS.find((l) => l.id === essay.level) || CERTIFICATION_LEVELS[1];

          return (
            <div
              key={essay.id}
              className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all shadow-md flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] px-2.5 py-0.5 rounded font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {essay.authorTag}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    {essay.score}分範文
                  </span>
                </div>

                <h4 className="text-base font-bold text-white">《{essay.title}》</h4>

                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {essay.summary}
                </p>

                {/* Key techniques tags */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {essay.keyTechniques.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] bg-slate-900 text-slate-400 border border-slate-800"
                    >
                      ✓ {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveSampleModal(essay)}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold rounded-xl border border-slate-800 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" /> 檢視全文與段落分析
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredEssays.length === 0 && (
        <div className="text-center py-12 bg-slate-950/50 rounded-2xl border border-slate-800 text-slate-400 space-y-2">
          <BookOpen className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm font-bold">查無符合「{searchTerm}」的範文</p>
          <p className="text-xs text-slate-500">嘗試清除關鍵字或切換篩選等級條件</p>
        </div>
      )}

      {/* Detail Inspector Modal */}
      {activeSampleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="p-2.5 bg-amber-500/20 text-amber-300 rounded-2xl border border-amber-500/30">
                  <Award className="w-6 h-6" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-400 uppercase">
                      {activeSampleModal.authorTag}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      【{activeSampleModal.score}分高分範文】
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white">
                    《{activeSampleModal.title}》
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveSampleModal(null)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Summary & Stats */}
              <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <span className="font-bold text-amber-300 block">範文特色與結構大意</span>
                <p className="text-slate-300 leading-relaxed">{activeSampleModal.summary}</p>
                <div className="flex flex-wrap gap-2 pt-1 text-slate-400">
                  <span>字數：{activeSampleModal.wordCount} 字</span>
                  <span>•</span>
                  <span>體裁：{activeSampleModal.genre}</span>
                  <span>•</span>
                  <span>建議佳詞：{activeSampleModal.recommendedVocabulary.join('、')}</span>
                </div>
              </div>

              {/* Paragraphs Breakdown with Comments */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" /> 逐段架構與名家寫作技巧點撥
                </h4>

                {activeSampleModal.paragraphs.map((p) => (
                  <div
                    key={p.paragraphIndex}
                    className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs"
                  >
                    <div className="flex items-center justify-between text-amber-300 font-bold border-b border-slate-800/80 pb-2">
                      <span>{p.title}</span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        第 {p.paragraphIndex} 段
                      </span>
                    </div>

                    <p className="text-slate-200 leading-relaxed font-serif bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                      {p.content}
                    </p>

                    <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20 text-amber-200">
                      {p.techniqueComment}
                    </div>
                  </div>
                ))}
              </div>

              {/* Full Text */}
              <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="font-bold text-white flex items-center gap-2">
                    <FileText className="w-4 h-4 text-cyan-400" /> 範文完整全文
                  </span>
                  <button
                    onClick={() => handleCopyFullText(activeSampleModal.fullText)}
                    className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors"
                  >
                    {copiedText ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" /> 已複製全文
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> 複製全文
                      </>
                    )}
                  </button>
                </div>
                <div className="whitespace-pre-wrap text-slate-300 leading-relaxed font-serif text-sm bg-slate-900/40 p-4 rounded-xl border border-slate-800/50">
                  {activeSampleModal.fullText}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-6 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={() => setActiveSampleModal(null)}
                className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white bg-slate-800 rounded-xl transition-colors"
              >
                關閉
              </button>

              {onSelectSampleForPractice && (
                <button
                  onClick={() => {
                    onSelectSampleForPractice(activeSampleModal);
                    setActiveSampleModal(null);
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-xl transition-colors flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                >
                  以此範文結構帶入作文練習 <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
