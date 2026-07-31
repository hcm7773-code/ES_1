import React, { useState, useEffect } from 'react';
import { EvaluationResult, EssayGenre, CertificationLevel } from '../types';
import { CERTIFICATION_LEVELS, PROMPT_PRESETS } from '../data/levels';
import {
  Compass,
  Calendar,
  CheckCircle2,
  Download,
  Sparkles,
  ArrowRight,
  BookmarkCheck,
  Award,
  Clock,
  Target,
  Bell,
  ExternalLink,
  Zap,
  RefreshCw
} from 'lucide-react';

interface LearningPathPlannerProps {
  portfolio: EvaluationResult[];
  onSelectPromptById?: (promptId: string) => void;
}

export interface WeeklyPlanItem {
  weekNumber: number;
  title: string;
  focusArea: string;
  recommendedGenre: EssayGenre;
  genreName: string;
  suggestedPromptTitle: string;
  suggestedPromptDescription: string;
  tips: string[];
  targetScore: number;
  isCompleted: boolean;
  dueDateStr: string; // e.g. "2026-08-07"
}

export const LearningPathPlanner: React.FC<LearningPathPlannerProps> = ({
  portfolio,
  onSelectPromptById,
}) => {
  const [completedWeeks, setCompletedWeeks] = useState<Record<number, boolean>>({});
  const [icsDownloaded, setIcsDownloaded] = useState<boolean>(false);

  // Load completed tasks from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('chinese_writing_learning_path_progress');
      if (saved) {
        setCompletedWeeks(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const toggleWeekCompletion = (weekNum: number) => {
    const updated = { ...completedWeeks, [weekNum]: !completedWeeks[weekNum] };
    setCompletedWeeks(updated);
    localStorage.setItem('chinese_writing_learning_path_progress', JSON.stringify(updated));
  };

  // Derive weak points from portfolio
  const totalEssays = portfolio.length;

  let lowestDimension = 'diction'; // default
  let lowestDimName = '詞彙修辭';
  let targetLevelName = '中級認證';

  if (totalEssays > 0) {
    const avgScores = {
      theme: 0,
      structure: 0,
      diction: 0,
      punctuation: 0,
      depth: 0,
    };

    portfolio.forEach((item) => {
      avgScores.theme += item.dimensionScores.theme || 80;
      avgScores.structure += item.dimensionScores.structure || 80;
      avgScores.diction += item.dimensionScores.diction || 80;
      avgScores.punctuation += item.dimensionScores.punctuation || 80;
      avgScores.depth += item.dimensionScores.depth || 80;
    });

    const entries = Object.entries(avgScores).map(([k, v]) => [k, v / totalEssays] as [string, number]);
    entries.sort((a, b) => a[1] - b[1]);

    lowestDimension = entries[0][0];

    const dimNames: Record<string, string> = {
      theme: '審題立意',
      structure: '章法結構',
      diction: '詞彙修辭',
      punctuation: '標點符號',
      depth: '感悟深度',
    };
    lowestDimName = dimNames[lowestDimension] || '詞彙修辭';

    // Target next certification level
    const latestPassed = portfolio.filter((p) => p.isPassed);
    if (latestPassed.length > 0) {
      const lastLevelId = latestPassed[latestPassed.length - 1].level;
      const idx = CERTIFICATION_LEVELS.findIndex((l) => l.id === lastLevelId);
      if (idx !== -1 && idx + 1 < CERTIFICATION_LEVELS.length) {
        targetLevelName = CERTIFICATION_LEVELS[idx + 1].name;
      } else {
        targetLevelName = CERTIFICATION_LEVELS[CERTIFICATION_LEVELS.length - 1].name;
      }
    }
  }

  // Generate 4-week tailored schedule with dates starting from next Monday
  const getNextDates = () => {
    const dates: string[] = [];
    const today = new Date();
    for (let i = 1; i <= 4; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i * 7);
      dates.push(d.toISOString().slice(0, 10));
    }
    return dates;
  };

  const dueDates = getNextDates();

  const weeklyPlans: WeeklyPlanItem[] = [
    {
      weekNumber: 1,
      title: `第 1 週：【${lowestDimName}】重點特訓`,
      focusArea: `根據過往數據，針對「${lowestDimName}」維度進行高階強化與文采打磨。`,
      recommendedGenre: 'lyric',
      genreName: '抒情感悟',
      suggestedPromptTitle: '那一次，我深深懂得了感謝',
      suggestedPromptDescription: '透過具體情境描寫與感悟細節，將感謝之情深刻融入文章脈絡。',
      tips: ['多運用感官摹寫與典雅詞彙', '注重情感起伏的細緻轉折', '結尾昇華為人生領悟'],
      targetScore: 85,
      isCompleted: !!completedWeeks[1],
      dueDateStr: dueDates[0],
    },
    {
      weekNumber: 2,
      title: '第 2 週：邏輯思辨與正反論證',
      focusArea: '練習辯證思維與條理分明的立場論證，提升文章邏輯說服力。',
      recommendedGenre: 'argumentative',
      genreName: '議論思辨',
      suggestedPromptTitle: 'AI時代下，人類不可被取代的能力',
      suggestedPromptDescription: '剖析人工智慧發展趨勢，並提出人類核心創造力與共情力的獨特價值。',
      tips: ['採用「引-申-正-反-合」五段式論證', '引用具體實例作為論據', '論點須清晰鮮明，避免模糊兩可'],
      targetScore: 88,
      isCompleted: !!completedWeeks[2],
      dueDateStr: dueDates[1],
    },
    {
      weekNumber: 3,
      title: '第 3 週：長篇佈局與情節鋪陳',
      focusArea: '挑戰高字數需求題型，強化跨段落架構佈局與伏筆對應。',
      recommendedGenre: 'narrative',
      genreName: '敘事記敘',
      suggestedPromptTitle: '一堂無價的課',
      suggestedPromptDescription: '記敘生活中出乎意料的經歷，描寫高潮起伏與心態改變契機。',
      tips: ['注意起承轉合的銜接順暢', '加入人物對話與心理活動描寫', '創造層次豐富的情節張力'],
      targetScore: 90,
      isCompleted: !!completedWeeks[3],
      dueDateStr: dueDates[2],
    },
    {
      weekNumber: 4,
      title: `第 4 週：全真模擬測驗（衝刺 ${targetLevelName}）`,
      focusArea: '設定時間限制全真模擬，綜合發揮審題、結構與修辭能力。',
      recommendedGenre: 'practical',
      genreName: '綜合與應用',
      suggestedPromptTitle: '給十年後自己的一封信',
      suggestedPromptDescription: '以實用書信體裁傾吐當前夢想與期許，字裡行間展現真摯情感。',
      tips: ['控制在 45 分鐘內完成', '完成後預留 3 分鐘檢查標點與錯別字', '目標突破 90 分高分檔次'],
      targetScore: 92,
      isCompleted: !!completedWeeks[4],
      dueDateStr: dueDates[3],
    },
  ];

  const completedCount = Object.values(completedWeeks).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 4) * 100);

  // Generate Google Calendar Event URL for a plan item
  const getGoogleCalendarUrl = (plan: WeeklyPlanItem) => {
    const title = encodeURIComponent(`【華語寫作練習】${plan.title}`);
    const details = encodeURIComponent(
      `寫作目標：${plan.focusArea}\n推薦題目：${plan.suggestedPromptTitle}\n建議寫作提醒：\n- ${plan.tips.join(
        '\n- '
      )}\n\n前往系統開始練習：https://ai.studio/build`
    );
    const dateFormatted = plan.dueDateStr.replace(/-/g, '');
    const dates = `${dateFormatted}T100000Z/${dateFormatted}T110000Z`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${dates}`;
  };

  // Generate ICS File for all 4 weeks
  const handleDownloadIcsFile = () => {
    let icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//華語作文檢定系統//AI學習路徑行事曆//ZH',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:華語作文練習定時計畫',
    ];

    weeklyPlans.forEach((plan) => {
      const dt = plan.dueDateStr.replace(/-/g, '');
      icsContent.push(
        'BEGIN:VEVENT',
        `UID:writing-plan-week${plan.weekNumber}-${dt}@chinesewriting.app`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
        `DTSTART:${dt}T090000Z`,
        `DTEND:${dt}T100000Z`,
        `SUMMARY:【華語寫作每週提醒】${plan.title}`,
        `DESCRIPTION:寫作重點：${plan.focusArea}\\n推薦題目：${plan.suggestedPromptTitle}\\n目標得分：${plan.targetScore} 分`,
        'STATUS:CONFIRMED',
        'BEGIN:VALARM',
        'TRIGGER:-PT12H',
        'ACTION:DISPLAY',
        `DESCRIPTION:提醒：今天有華語寫作練習計畫《${plan.suggestedPromptTitle}》`,
        'END:VALARM',
        'END:VEVENT'
      );
    });

    icsContent.push('END:VCALENDAR');

    const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', '華語作文_4週學習排程提醒.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    setIcsDownloaded(true);
    setTimeout(() => setIcsDownloaded(false), 4000);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-4 h-4" /> AI 智慧量身定制
          </div>
          <h3 className="text-2xl font-black text-white flex items-center gap-2">
            AI 寫作升級學習路徑 (4 週鍛鍊計畫)
          </h3>
          <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">
            系統依據您的寫作歷程數據，精準偵測弱點領域「<span className="text-amber-400 font-bold">{lowestDimName}</span>
            」，並為您規劃下一階段挑戰「<span className="text-indigo-400 font-bold">{targetLevelName}</span>」的每週特訓藍圖。
          </p>
        </div>

        {/* Calendar Sync Actions */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleDownloadIcsFile}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-3 rounded-2xl text-xs font-bold transition-all shadow-lg shadow-indigo-600/20 flex items-center gap-2 border border-indigo-500"
          >
            {icsDownloaded ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" /> 已匯出 .ics 行事曆
              </>
            ) : (
              <>
                <Download className="w-4 h-4" /> 匯出通用行事曆 (.ics)
              </>
            )}
          </button>
        </div>
      </div>

      {/* Progress Dashboard Bar */}
      <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full sm:w-auto">
          <div className="p-3 bg-amber-500/20 text-amber-400 rounded-2xl border border-amber-500/30 font-bold">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-medium block">目前計畫完成總進度</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-white font-mono">{progressPercent}%</span>
              <span className="text-xs text-slate-400">({completedCount} / 4 週任務已達成)</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full sm:w-64 bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800">
          <div
            className="bg-gradient-to-r from-amber-500 via-indigo-500 to-emerald-400 h-full transition-all duration-700 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* 4 Weekly Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {weeklyPlans.map((plan) => (
          <div
            key={plan.weekNumber}
            className={`rounded-3xl p-6 border transition-all duration-300 relative flex flex-col justify-between space-y-5 ${
              plan.isCompleted
                ? 'bg-slate-950/90 border-emerald-500/40 opacity-90'
                : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            {/* Top Tag & Checkbox */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-black tracking-wide ${
                      plan.isCompleted
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    {plan.title}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> 預計日期：{plan.dueDateStr}
                  </span>
                </div>
              </div>

              {/* Toggle Completion */}
              <button
                onClick={() => toggleWeekCompletion(plan.weekNumber)}
                className={`p-2 rounded-xl border transition-all flex items-center justify-center ${
                  plan.isCompleted
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                }`}
                title={plan.isCompleted ? '標記為未完成' : '標記為已完成'}
              >
                <CheckCircle2 className="w-5 h-5 fill-current" />
              </button>
            </div>

            {/* Core Content */}
            <div className="space-y-3">
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-3.5 rounded-2xl border border-slate-800/80">
                <strong className="text-amber-400 block mb-0.5">訓練重點：</strong>
                {plan.focusArea}
              </p>

              {/* Recommended Prompt Box */}
              <div className="bg-slate-900/40 p-3.5 rounded-2xl border border-slate-800/60 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium flex items-center gap-1">
                    <Target className="w-3.5 h-3.5 text-indigo-400" /> 推薦練習題目：
                  </span>
                  <span className="text-[11px] text-indigo-300 font-bold bg-indigo-950 px-2 py-0.5 rounded-md border border-indigo-800">
                    {plan.genreName}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">《{plan.suggestedPromptTitle}》</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2">
                  {plan.suggestedPromptDescription}
                </p>
              </div>

              {/* Tips */}
              <div className="space-y-1">
                <span className="text-[11px] text-slate-400 font-bold">高分技巧叮嚀：</span>
                <ul className="space-y-1 text-xs text-slate-300">
                  {plan.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-center gap-1.5 text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
              {/* Add to Google Calendar */}
              <a
                href={getGoogleCalendarUrl(plan)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-3 py-2 text-slate-400 hover:text-slate-200 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors flex items-center justify-center gap-1.5 font-medium text-[11px]"
              >
                <Bell className="w-3.5 h-3.5 text-amber-400" /> 加入 Google 行事曆
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              {/* Target Score Badge */}
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-mono">
                <span>預期解鎖分數:</span>
                <span className="font-bold text-amber-400 font-mono text-xs">
                  {plan.targetScore} 分+
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
