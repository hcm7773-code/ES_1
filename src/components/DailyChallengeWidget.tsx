import React, { useState, useEffect } from 'react';
import { PromptPreset } from '../types';
import { PROMPT_PRESETS } from '../data/levels';
import { Flame, Sparkles, Calendar, ArrowRight, RefreshCw, CheckCircle2, Award, Zap } from 'lucide-react';

interface DailyChallengeWidgetProps {
  onSelectPrompt: (prompt: PromptPreset) => void;
  streakDays: number;
  isTodayCompleted: boolean;
}

export const DAILY_CHALLENGES_POOL: PromptPreset[] = [
  ...PROMPT_PRESETS,
  {
    id: 'daily-1',
    title: '一堂無價的課',
    level: 'intermediate',
    genre: 'narrative',
    minWords: 500,
    maxWords: 800,
    description: '記敘生活或學習中某次出乎意料的經驗，細緻描寫過程中發生的起伏，並說明該次經驗帶給你的心靈啟發。',
    writingTips: ['起：引出事件發生的時空背景', '承：詳細描寫事件發展與驚險點', '轉：心態產生改變的契機', '合：歸納這堂課的深刻體悟'],
    sampleOutlines: ['描述事件背景與當時的心態', '遭遇挫折或意外轉折的瞬間', '獲得啟發並重新整裝出發', '總結此經驗對未來人生的深遠影響'],
    exemplarExcerpt: '那不是一堂開在教室裡的課，而是一次在暴風雨中與自我對話的深刻歷程...',
  },
  {
    id: 'daily-2',
    title: '給十年後自己的一封信',
    level: 'upper_intermediate',
    genre: 'practical',
    minWords: 600,
    maxWords: 900,
    description: '以書信體裁，向十年後的自己傾吐當前的夢想、焦慮與期許，並展現對未來的熱情與堅定信心。',
    writingTips: ['合乎書信格式與稱謂', '真摯表達當前的困惑與期許', '對未來的自我提問與勉勵', '文字溫暖且富涵深情'],
    sampleOutlines: ['親切開頭與時空對話', '分享現階段最關心的夢想與挑戰', '想像十年後的自己並給予叮嚀', '溫馨祝願與落款'],
    exemplarExcerpt: '展信舒顏。不知十年後的你，是否依然保持著當初這份對萬物好奇的熾熱眼神？',
  },
  {
    id: 'daily-3',
    title: '科技時代的孤獨與連結',
    level: 'advanced',
    genre: 'argumentative',
    minWords: 700,
    maxWords: 1000,
    description: '社群媒體讓溝通無遠弗屆，卻也讓人心產生隔閡。請論述現代科技對人際互動之雙面影響，並提出如何重建真摯情感連結。',
    writingTips: ['雙向思辨不走極端', '引用生活現象作為佐證', '提出具體可行的人文處方'],
    sampleOutlines: ['點出螢幕背後的孤獨現象', '剖析社群媒體對心理的雙重影響', '舉例說明虛擬與現實的落差', '提出平衡科技與實體情感之具體建議'],
    exemplarExcerpt: '當讚數取代了眼神的交會，我們獲得了全世界的關注，卻也失去了最真實的擁抱...',
  },
];

export const DailyChallengeWidget: React.FC<DailyChallengeWidgetProps> = ({
  onSelectPrompt,
  streakDays,
  isTodayCompleted,
}) => {
  const [challengeIndex, setChallengeIndex] = useState<number>(0);

  // Deterministic daily challenge selection based on current date
  useEffect(() => {
    const todayStr = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD
    let hash = 0;
    for (let i = 0; i < todayStr.length; i++) {
      hash = todayStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    const dayIndex = Math.abs(hash) % DAILY_CHALLENGES_POOL.length;
    setChallengeIndex(dayIndex);
  }, []);

  const currentChallenge = DAILY_CHALLENGES_POOL[challengeIndex];

  const handleNextRandom = () => {
    setChallengeIndex((prev) => (prev + 1) % DAILY_CHALLENGES_POOL.length);
  };

  const todayFormatted = new Date().toLocaleDateString('zh-TW', {
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });

  return (
    <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden space-y-5">
      {/* Glow effect */}
      <div className="absolute -right-12 -top-12 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-500/20 pb-4">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 rounded-2xl shadow-lg font-bold">
            <Zap className="w-5 h-5 fill-current" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> {todayFormatted} 每日特訓題目
              </span>
              {isTodayCompleted && (
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1 font-bold">
                  <CheckCircle2 className="w-3 h-3" /> 今日已打卡
                </span>
              )}
            </div>
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              《{currentChallenge.title}》
            </h3>
          </div>
        </div>

        {/* Streak Counter Box */}
        <div className="flex items-center gap-3 bg-slate-950/80 px-4 py-2.5 rounded-2xl border border-amber-500/30 shrink-0">
          <div className="p-2 bg-gradient-to-tr from-orange-500 to-amber-400 rounded-xl text-slate-950 font-bold animate-pulse">
            <Flame className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-bold block">連續打卡紀錄</span>
            <span className="text-lg font-black font-mono text-amber-400">
              {streakDays} <span className="text-xs text-slate-300 font-normal">天</span>
            </span>
          </div>
        </div>
      </div>

      {/* Challenge Description */}
      <div className="space-y-3">
        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
          {currentChallenge.description}
        </p>

        {/* Writing Tips badges */}
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="text-slate-400 font-medium py-0.5">寫作關鍵提醒：</span>
          {currentChallenge.writingTips.map((tip, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-xl bg-slate-900 text-amber-300 border border-slate-800 text-[11px] font-medium"
            >
              ✦ {tip}
            </span>
          ))}
        </div>
      </div>

      {/* Action Bar */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={handleNextRandom}
          className="w-full sm:w-auto px-4 py-2.5 text-xs text-slate-400 hover:text-slate-200 bg-slate-900/80 hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors flex items-center justify-center gap-2 font-bold"
        >
          <RefreshCw className="w-3.5 h-3.5" /> 換一題每日挑戰
        </button>

        <button
          onClick={() => onSelectPrompt(currentChallenge)}
          className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-xs rounded-2xl transition-all shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 group"
        >
          <Sparkles className="w-4 h-4 fill-current" /> 接受每日挑戰並開始寫作
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
