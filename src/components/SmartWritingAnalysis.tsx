import React, { useState } from 'react';
import { EvaluationResult, DimensionScores } from '../types';
import {
  Sparkles,
  BookOpen,
  Target,
  Compass,
  Lightbulb,
  CheckCircle2,
  TrendingUp,
  Brain,
  ArrowRight,
  BookMarked,
  Award,
  Layers
} from 'lucide-react';

interface SmartWritingAnalysisProps {
  portfolio: EvaluationResult[];
}

interface ReadingRecommendation {
  id: string;
  title: string;
  author: string;
  dimensionKey: keyof DimensionScores;
  dimensionLabel: string;
  tag: string;
  reason: string;
  actionableTip: string;
}

interface ExerciseSuggestion {
  id: string;
  title: string;
  dimensionKey: keyof DimensionScores;
  dimensionLabel: string;
  difficulty: '初級' | '進階' | '高階';
  targetGoal: string;
  method: string;
  samplePrompt: string;
}

const READING_LIBRARY: Record<keyof DimensionScores, ReadingRecommendation[]> = {
  theme: [
    {
      id: 'theme-1',
      title: '《國寫審題與立意破題特訓》',
      author: '徐國能 教授',
      dimensionKey: 'theme',
      dimensionLabel: '審題立意',
      tag: '核心審題',
      reason: '針對寫作容易偏題、發意平淡者，提供多維度解題視角與主題發散法。',
      actionableTip: '閱讀時記錄作者如何從日常微小事物延伸出哲學與人生思考。',
    },
    {
      id: 'theme-2',
      title: '《生活中的思辨與抒情》',
      author: '簡媜',
      dimensionKey: 'theme',
      dimensionLabel: '審題立意',
      tag: '立意昇華',
      reason: '學習名家如何將平凡題材提煉出深刻獨到的核心立意。',
      actionableTip: '嘗試找出每篇文章的「題眼」，分析其切入視角的獨特之處。',
    },
  ],
  structure: [
    {
      id: 'struct-1',
      title: '《文章開合與金字塔結構》',
      author: '張輝誠 老師',
      dimensionKey: 'structure',
      dimensionLabel: '結構組織',
      tag: '邏輯脈絡',
      reason: '專治段落鬆散、起承轉合生硬，掌握經典四段式與三層遞進架構。',
      actionableTip: '寫作前先畫出心智圖或寫下三句提綱，確保段落間有強邏輯遞進。',
    },
    {
      id: 'struct-2',
      title: '《現代散文架構與鋪陳藝術》',
      author: '廖玉蕙',
      dimensionKey: 'structure',
      dimensionLabel: '結構組織',
      tag: '佈局藝術',
      reason: '學習如何安排首尾呼應、前後伏筆，使全篇結構渾然一體。',
      actionableTip: '標記名家文章中段落銜接的關鍵轉折詞，分析其承上啟下的功能。',
    },
  ],
  diction: [
    {
      id: 'dict-1',
      title: '《國語文成語與美詞精選輯》',
      author: '教育部國語推行委員會',
      dimensionKey: 'diction',
      dimensionLabel: '文辭修辭',
      tag: '詞彙豐富度',
      reason: '擴充詞彙量，擺脫重複使用「很」、「非常」等平淡形容詞的習慣。',
      actionableTip: '每日積累 3 個進階成語或動詞，並在練習作文中主動替代通俗詞彙。',
    },
    {
      id: 'dict-2',
      title: '《修辭學與意象摹寫》',
      author: '黃慶萱',
      dimensionKey: 'diction',
      dimensionLabel: '文辭修辭',
      tag: '感官摹寫',
      reason: '精通轉喻、比擬、視覺與聽覺摹寫，提升文章文學色彩。',
      actionableTip: '練習「不直接說出情感」的間接描寫（如用微風、陰雨表現心情）。',
    },
  ],
  punctuation: [
    {
      id: 'punc-1',
      title: '《教育部重訂標點符號手冊》',
      author: '教育部',
      dimensionKey: 'punctuation',
      dimensionLabel: '標點錯字',
      tag: '符號規範',
      reason: '矯正一逗到底、錯用冒號與破折號問題，建立嚴謹標點規範。',
      actionableTip: '作文完成後進行二次校對，特別檢查「，」與「。」的合理分句。',
    },
  ],
  depth: [
    {
      id: 'depth-1',
      title: '《經典思辨100題：從個人到社會》',
      author: '麥可·桑德爾',
      dimensionKey: 'depth',
      dimensionLabel: '情感思想',
      tag: '思辨深度',
      reason: '培養多角度價值衝擊檢視能力，讓文章具備哲學與人文思維關懷。',
      actionableTip: '思考立場的反面意見，並在文中寫出「雖然...然而...」的辯證段落。',
    },
    {
      id: 'depth-2',
      title: '《靈魂的重量：當代散文選》',
      author: '蔣勳',
      dimensionKey: 'depth',
      dimensionLabel: '情感思想',
      tag: '情感感染',
      reason: '深化個人真情實感表達，避免空洞說教與口號式喊話。',
      actionableTip: '描寫具體的記憶物件與細節動作，透過具象物件承載抽象情感。',
    },
  ],
  levelFit: [
    {
      id: 'level-1',
      title: '《高效長篇寫作與篇幅控管特訓》',
      author: '華語寫作研究中心',
      dimensionKey: 'levelFit',
      dimensionLabel: '等級符應',
      tag: '篇幅控管',
      reason: '解決字數不足或鋪陳過長問題，精準掌控評核等級規範與節奏。',
      actionableTip: '依據目標字數分配各段比例（開頭15%、正文70%、結尾15%）。',
    },
  ],
};

const EXERCISE_LIBRARY: Record<keyof DimensionScores, ExerciseSuggestion[]> = {
  theme: [
    {
      id: 'ex-theme-1',
      title: '三視角破題法練習',
      dimensionKey: 'theme',
      dimensionLabel: '審題立意',
      difficulty: '進階',
      targetGoal: '提升開篇切題角度與立意高度',
      method: '給定同一題目，分別從「個人體驗」、「社會現象」、「哲學反思」三個層面各寫一段 100 字開頭。',
      samplePrompt: '演練題目：《窗外的風景》',
    },
  ],
  structure: [
    {
      id: 'ex-struct-1',
      title: '經典起承轉合提綱鍛鍊',
      dimensionKey: 'structure',
      dimensionLabel: '結構組織',
      difficulty: '初級',
      targetGoal: '建立邏輯嚴密的四段式架構',
      method: '不直接寫全文，先列出「起（點題）、承（實例）、轉（思辨轉折）、合（總結昇華）」的條列提綱。',
      samplePrompt: '演練題目：《一次難忘的挫折》',
    },
  ],
  diction: [
    {
      id: 'ex-dict-1',
      title: '感官摹寫與通俗詞彙替換特訓',
      dimensionKey: 'diction',
      dimensionLabel: '文辭修辭',
      difficulty: '進階',
      targetGoal: '消除平淡平庸語詞，增強語感美感',
      method: '將 50 字的簡單描寫句，加入「視覺、聽覺、觸覺」兩種以上感官，並用轉喻或比擬修飾。',
      samplePrompt: '改寫句：「下雨了，風吹過樹葉很冷。」',
    },
  ],
  punctuation: [
    {
      id: 'ex-punc-1',
      title: '斷句與標點精準校對法',
      dimensionKey: 'punctuation',
      dimensionLabel: '標點錯字',
      difficulty: '初級',
      targetGoal: '消除一逗到底與錯別字',
      method: '朗讀文章，凡是呼吸停頓處檢視是否應使用句號、分號或頓號，並核對同音異義字。',
      samplePrompt: '演練方式：拿取過往文章進行二次紅筆批註與複查。',
    },
  ],
  depth: [
    {
      id: 'ex-depth-1',
      title: '正反辯證與情感寄託寫作',
      dimensionKey: 'depth',
      dimensionLabel: '情感思想',
      difficulty: '高階',
      targetGoal: '深化論述層次與感人思辨力',
      method: '在論述中主動加入「反方思考點」，並用具體懷舊物品作為情感象徵對象。',
      samplePrompt: '演練題目：《科技帶來的便利與疏離》',
    },
  ],
  levelFit: [
    {
      id: 'ex-level-1',
      title: '字數配比與大綱鋪陳速練',
      dimensionKey: 'levelFit',
      dimensionLabel: '等級符應',
      difficulty: '進階',
      targetGoal: '達到檢定目標字數與節奏流暢',
      method: '以 800 字為目標，定下開頭（120字）、正文一（280字）、正文二（280字）、結尾（120字）定量配比。',
      samplePrompt: '演練題目：《守候》',
    },
  ],
};

export const SmartWritingAnalysis: React.FC<SmartWritingAnalysisProps> = ({ portfolio }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reading' | 'exercise'>('overview');

  if (portfolio.length === 0) {
    return null;
  }

  // Calculate average scores per dimension
  const dimensionAverages = (
    [
      { key: 'theme', label: '審題立意' },
      { key: 'structure', label: '結構組織' },
      { key: 'diction', label: '文辭修辭' },
      { key: 'punctuation', label: '標點錯字' },
      { key: 'depth', label: '情感思想' },
      { key: 'levelFit', label: '等級符應' },
    ] as const
  ).map((dim) => {
    const avg = Math.round(
      portfolio.reduce((sum, item) => sum + (item.dimensionScores?.[dim.key] || 0), 0) / portfolio.length
    );
    return { key: dim.key, label: dim.label, avg };
  });

  // Sort dimensions from lowest to highest to identify weaknesses
  const sortedDimensions = [...dimensionAverages].sort((a, b) => a.avg - b.avg);
  const weakestDimension = sortedDimensions[0];
  const secondWeakest = sortedDimensions[1];
  const strongestDimension = sortedDimensions[sortedDimensions.length - 1];

  // Collect recommended books for weaknesses
  const recommendedBooks: ReadingRecommendation[] = [
    ...(READING_LIBRARY[weakestDimension.key] || []),
    ...(READING_LIBRARY[secondWeakest.key] || []),
  ];

  // Collect recommended exercises
  const recommendedExercises: ExerciseSuggestion[] = [
    ...(EXERCISE_LIBRARY[weakestDimension.key] || []),
    ...(EXERCISE_LIBRARY[secondWeakest.key] || []),
  ];

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Brain className="w-4 h-4 text-amber-400" /> AI 弱點診斷與專屬學習路徑
          </div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            智能寫作分析與個人化建議
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            綜合分析考生的 {portfolio.length} 篇檢定紀錄，精準指明寫作短板並提供延伸讀物與修練題目
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center bg-slate-950 p-1 rounded-2xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
              activeTab === 'overview'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" /> 弱點診斷
          </button>
          <button
            onClick={() => setActiveTab('reading')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
              activeTab === 'reading'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookMarked className="w-3.5 h-3.5" /> 推薦書單 ({recommendedBooks.length})
          </button>
          <button
            onClick={() => setActiveTab('exercise')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
              activeTab === 'exercise'
                ? 'bg-amber-500 text-slate-950 shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5" /> 專屬練習 ({recommendedExercises.length})
          </button>
        </div>
      </div>

      {/* Overview Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Main Assessment Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Strongest Area */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-emerald-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> 核心強項優勢
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  {strongestDimension.avg}分
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">{strongestDimension.label}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                表現在歷次檢定中表現突出，表現穩定且具備良好功底，請繼續維持此特質。
              </p>
            </div>

            {/* Main Weakness */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-amber-500/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> 最需提升維度
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                  {weakestDimension.avg}分
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">{weakestDimension.label}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                這是影響總體突破瓶頸的關鍵點，建議優先參考下方專屬書單與鍛鍊題目進行重點攻堅。
              </p>
            </div>

            {/* Secondary Growth Area */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-indigo-500/30 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-400 flex items-center gap-1.5">
                  <Compass className="w-4 h-4" /> 次要成長潛力
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                  {secondWeakest.avg}分
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">{secondWeakest.label}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                具備良好進步空間，若能在日常描繪與練習中多加留意，將能帶來顯著的分數躍升。
              </p>
            </div>
          </div>

          {/* Detailed Diagnosis Text */}
          <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800 space-y-3">
            <h4 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" /> 導師寫作突破建言
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              根據歷史作文檢定表現，您在「<strong>{strongestDimension.label}</strong>」表現相當成熟（平均 {strongestDimension.avg} 分），代表文章能展現基礎架構與語感。現階段寫作瓶頸主要落在「<strong>{weakestDimension.label}</strong>」（平均 {weakestDimension.avg} 分）與「<strong>{secondWeakest.label}</strong>」（平均 {secondWeakest.avg} 分）。
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              建議下一步練習時，可將重點放在：「<strong>針對【{weakestDimension.label}】進行專項鍛鍊，並透過閱讀優質文章學習修辭與段落組織方式</strong>」。
            </p>
          </div>
        </div>
      )}

      {/* Reading Recommendations Tab Content */}
      {activeTab === 'reading' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              根據弱點維度「{weakestDimension.label}」與「{secondWeakest.label}」自動匹配：
            </span>
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" /> 共推薦 {recommendedBooks.length} 本延伸讀物
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedBooks.map((book) => (
              <div
                key={book.id}
                className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {book.dimensionLabel}專題
                    </span>
                    <span className="text-[11px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {book.tag}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-0.5">{book.title}</h4>
                  <p className="text-xs text-slate-400 mb-3">作者：{book.author}</p>

                  <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3 rounded-xl border border-slate-800/80 mb-3">
                    <strong className="text-amber-400 font-medium block mb-1">推薦理由：</strong>
                    {book.reason}
                  </p>
                </div>

                <div className="bg-indigo-950/30 p-3 rounded-xl border border-indigo-500/20 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-indigo-200">
                    <strong>閱讀小訣竅：</strong> {book.actionableTip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exercise Suggestions Tab Content */}
      {activeTab === 'exercise' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">
              針對您的進步空間量身定制的特訓菜單：
            </span>
            <span className="text-xs font-bold text-indigo-400 flex items-center gap-1">
              <Target className="w-3.5 h-3.5" /> 共 {recommendedExercises.length} 項精準訓練
            </span>
          </div>

          <div className="space-y-4">
            {recommendedExercises.map((ex) => (
              <div
                key={ex.id}
                className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {ex.dimensionLabel}專項
                    </span>
                    <h4 className="text-base font-bold text-white">{ex.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
                    難度：{ex.difficulty}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                    <span className="font-bold text-amber-300 block">訓練目標</span>
                    <p className="text-slate-300">{ex.targetGoal}</p>
                  </div>
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 space-y-1">
                    <span className="font-bold text-amber-300 block">具體執行方式</span>
                    <p className="text-slate-300">{ex.method}</p>
                  </div>
                </div>

                <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 flex items-center justify-between gap-2 text-xs">
                  <span className="text-amber-200 font-medium">💡 {ex.samplePrompt}</span>
                  <span className="text-[11px] text-amber-400 font-bold shrink-0 flex items-center gap-1">
                    即可前往作文檢定實作練習 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
