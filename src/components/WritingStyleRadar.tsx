import React from 'react';
import { EvaluationResult, EssayGenre } from '../types';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell
} from 'recharts';
import { Feather, Sparkles, Compass, Target, BookOpen, Layers, Award, TrendingUp, HelpCircle } from 'lucide-react';

interface WritingStyleRadarProps {
  portfolio: EvaluationResult[];
}

const GENRE_LABELS: Record<EssayGenre, { label: string; desc: string; color: string }> = {
  narrative: { label: '敘事記敘', desc: '人物事件描繪、情節推移與情境刻畫', color: '#f59e0b' },
  lyric: { label: '抒情感悟', desc: '情感抒發、景物寄託與心靈共鳴', color: '#ec4899' },
  expository: { label: '說明剖析', desc: '事理解析、結構條理與客觀闡釋', color: '#06b6d4' },
  argumentative: { label: '議論思辨', desc: '立場論證, 正反辯證與邏輯推演', color: '#8b5cf6' },
  practical: { label: '實用應用', desc: '書信公文、應用文體與實務寫作', color: '#10b981' },
};

export const WritingStyleRadar: React.FC<WritingStyleRadarProps> = ({ portfolio }) => {
  if (!portfolio || portfolio.length === 0) return null;

  // Calculate genre distribution
  const totalEssays = portfolio.length;

  const genreStats = (Object.keys(GENRE_LABELS) as EssayGenre[]).map((gKey) => {
    const essaysInGenre = portfolio.filter((item) => item.genre === gKey);
    const count = essaysInGenre.length;
    const proportion = totalEssays > 0 ? Math.round((count / totalEssays) * 100) : 0;
    const avgScore =
      count > 0
        ? Math.round(essaysInGenre.reduce((sum, item) => sum + item.totalScore, 0) / count)
        : 0;

    return {
      genreKey: gKey,
      genreName: GENRE_LABELS[gKey].label,
      count,
      proportion, // %
      avgScore,   // 0-100
      color: GENRE_LABELS[gKey].color,
    };
  });

  // Calculate Radar Chart relative index (normalized to 100 for score/proportion)
  const radarChartData = genreStats.map((item) => ({
    subject: item.genreName,
    '作品篇數(篇)': item.count,
    '篇數佔比(%)': item.proportion,
    '體裁平均得分': item.avgScore,
  }));

  // Style archetype analysis
  const sortedByCount = [...genreStats].sort((a, b) => b.count - a.count);
  const primaryGenre = sortedByCount[0];
  const leastPracticedGenre = sortedByCount[sortedByCount.length - 1];

  // Diversity Index calculation (0-100 based on distribution entropy)
  const nonZeroGenres = genreStats.filter((g) => g.count > 0).length;
  const diversityIndex = Math.min(100, Math.round((nonZeroGenres / 5) * 100));

  let archetypeTitle = '多樣探索型作家';
  let archetypeDesc = '您的文章涵蓋了多種文章體裁，具備良好的全面適應力與文體轉換潛能。';

  if (diversityIndex >= 80) {
    archetypeTitle = '全能通才型 (文體轉換自如)';
    archetypeDesc = '您在記敘、說明、議論與抒情等多元體裁皆有深厚涉獵，展現極高之語文全方位素養！';
  } else if (primaryGenre.genreKey === 'argumentative') {
    archetypeTitle = '思辨論證型 (理性嚴密)';
    archetypeDesc = '您特別擅長邏輯推演、正反辯證與結構完整的知性寫作，觀點獨到且極具說服力。';
  } else if (primaryGenre.genreKey === 'narrative' || primaryGenre.genreKey === 'lyric') {
    archetypeTitle = '感性描繪型 (情采飛揚)';
    archetypeDesc = '您擅長細緻的情節刻畫與豐富的情感傳達，文筆生動具感染力，能引起強烈共鳴。';
  } else if (primaryGenre.genreKey === 'expository' || primaryGenre.genreKey === 'practical') {
    archetypeTitle = '條理說明型 (嚴謹務實)';
    archetypeDesc = '您的文字清晰嚴謹、架構井然有序，善於說明條理與實務邏輯，極具極佳溝通成效。';
  }

  return (
    <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Compass className="w-4 h-4 text-amber-400" /> 體裁與風格分佈洞察
          </div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            寫作風格雷達圖與體裁偏好分析
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            統計歷年評核作品之敘事、抒情、說明、議論與應用文體比例與表現分佈
          </p>
        </div>

        {/* Diversity Badge */}
        <div className="bg-slate-950 px-4 py-2 rounded-2xl border border-slate-800 flex items-center gap-3 shrink-0">
          <span className="p-2 bg-indigo-500/20 text-indigo-300 rounded-xl">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <span className="text-[10px] text-slate-400 font-medium block">文體多元度指數</span>
            <span className="text-lg font-black text-indigo-400 font-mono">
              {diversityIndex} <span className="text-xs text-slate-400 font-normal">/ 100</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Style Radar Chart */}
        <div className="lg:col-span-7 h-[320px] sm:h-[360px] w-full flex items-center justify-center bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarChartData}>
              <PolarGrid stroke="#334155" strokeDasharray="3 3" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#cbd5e1', fontSize: 12, fontWeight: 600 }}
              />
              <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#475569" fontSize={10} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  borderColor: '#334155',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                  fontSize: '0.75rem',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '0.75rem' }} />
              <Radar
                name="篇數佔比(%)"
                dataKey="篇數佔比(%)"
                stroke="#06b6d4"
                fill="#06b6d4"
                fillOpacity={0.3}
              />
              <Radar
                name="體裁平均得分"
                dataKey="體裁平均得分"
                stroke="#8b5cf6"
                fill="#8b5cf6"
                fillOpacity={0.35}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Style Archetype & Analysis Cards */}
        <div className="lg:col-span-5 space-y-4">
          {/* Primary Style Archetype Card */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-amber-500/30 space-y-2 relative overflow-hidden">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
              <Sparkles className="w-4 h-4 text-amber-400" /> 個人寫作風格定位
            </div>
            <h4 className="text-base font-extrabold text-white">{archetypeTitle}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{archetypeDesc}</p>
          </div>

          {/* Practice Recommendation */}
          <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
              <Target className="w-4 h-4 text-indigo-400" /> 下階段建議補強文體
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-bold text-white">
                {GENRE_LABELS[leastPracticedGenre.genreKey].label}
              </span>
              <span className="text-xs font-mono font-bold text-slate-400">
                目前僅 {leastPracticedGenre.count} 篇 ({leastPracticedGenre.proportion}%)
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              建議在題目庫選擇「{GENRE_LABELS[leastPracticedGenre.genreKey].label}」相關題目進行寫作練習，以強化語文通才能力。
            </p>
          </div>

          {/* Genre Breakdown List */}
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <span className="font-bold text-slate-300 block mb-2">五大文章體裁分佈明細</span>
            <div className="space-y-2">
              {genreStats.map((item) => (
                <div key={item.genreKey} className="space-y-1">
                  <div className="flex items-center justify-between text-slate-300">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.genreName}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {item.count} 篇 ({item.proportion}%) • 平均 {item.avgScore} 分
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                    <div
                      className="h-full transition-all duration-500 rounded-full"
                      style={{
                        width: `${item.proportion}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
