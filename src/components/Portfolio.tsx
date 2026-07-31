import React, { useState } from 'react';
import { EvaluationResult, DimensionScores } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';
import { DigitalCertificate } from './DigitalCertificate';
import { SmartWritingAnalysis } from './SmartWritingAnalysis';
import { AchievementBadges } from './AchievementBadges';
import { VocabularyDashboard } from './VocabularyDashboard';
import { WritingStyleRadar } from './WritingStyleRadar';
import { LearningPathPlanner } from './LearningPathPlanner';
import { Award, BookOpen, Trash2, Eye, Calendar, TrendingUp, BarChart3, ShieldCheck, Sparkles, Download, FileJson, CheckCircle2, Flame } from 'lucide-react';
import { calculateStreakDays } from '../lib/streak';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from 'recharts';

interface PortfolioProps {
  portfolio: EvaluationResult[];
  onDeleteRecord: (id: string) => void;
  onSelectEvaluation: (evalItem: EvaluationResult) => void;
}

const DIMENSION_CONFIG: { key: keyof DimensionScores; label: string; description: string }[] = [
  { key: 'theme', label: '審題立意', description: '能否精準切題並發揮獨到立意' },
  { key: 'structure', label: '結構組織', description: '起承轉合與段落邏輯脈絡' },
  { key: 'diction', label: '文辭修辭', description: '詞彙豐富度與成語修辭運用' },
  { key: 'punctuation', label: '標點錯字', description: '標點符號規範與用字正確性' },
  { key: 'depth', label: '情感思想', description: '文采感染力與思辨深度' },
  { key: 'levelFit', label: '等級符應', description: '字數長度與目標等級契合度' },
];

export const Portfolio: React.FC<PortfolioProps> = ({
  portfolio,
  onDeleteRecord,
  onSelectEvaluation,
}) => {
  const [selectedCertificate, setSelectedCertificate] = useState<EvaluationResult | null>(null);
  const [selectedEssayId, setSelectedEssayId] = useState<string | 'all'>('all');
  const [exportSuccess, setExportSuccess] = useState<boolean>(false);

  const handleExportAllRecords = () => {
    if (portfolio.length === 0) return;

    const exportData = {
      systemName: '華語作文檢定與寫作能力認證系統',
      exportTimestamp: new Date().toISOString(),
      exportDateFormatted: new Date().toLocaleString('zh-TW'),
      statsSummary: {
        totalEssays: portfolio.length,
        averageScore: overallAvgScore,
        certificatesEarned: portfolio.filter((p) => p.isPassed).length,
        totalWords: portfolio.reduce((sum, item) => sum + (item.wordCount || 0), 0),
      },
      evaluations: portfolio,
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement('a');
    const fileName = `華語作文檢定_歷程完整備份_${new Date().toISOString().slice(0, 10)}.json`;

    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3500);
  };

  // Calculate radar data
  const calculateRadarData = () => {
    if (portfolio.length === 0) return [];

    const selectedEssay = portfolio.find((item) => item.id === selectedEssayId);

    return DIMENSION_CONFIG.map((dim) => {
      const avgScore = Math.round(
        portfolio.reduce((sum, item) => sum + (item.dimensionScores?.[dim.key] || 0), 0) / portfolio.length
      );

      const latestScore = portfolio[0]?.dimensionScores?.[dim.key] || 0;
      const selectedScore = selectedEssay ? selectedEssay.dimensionScores?.[dim.key] || 0 : undefined;

      return {
        subject: dim.label,
        '整體平均得分': avgScore,
        '最新一次得分': latestScore,
        ...(selectedEssay ? { '當前選取作品': selectedScore } : {}),
        fullMark: 100,
      };
    });
  };

  const radarData = calculateRadarData();

  // Find highest and lowest scoring dimensions across portfolio
  const getDimensionAverages = () => {
    if (portfolio.length === 0) return { highest: null, lowest: null };
    
    const averages = DIMENSION_CONFIG.map((dim) => {
      const avg = Math.round(
        portfolio.reduce((sum, item) => sum + (item.dimensionScores?.[dim.key] || 0), 0) / portfolio.length
      );
      return { label: dim.label, avg };
    });

    averages.sort((a, b) => b.avg - a.avg);

    return {
      highest: averages[0],
      lowest: averages[averages.length - 1],
    };
  };

  const { highest, lowest } = getDimensionAverages();
  const overallAvgScore = portfolio.length > 0
    ? Math.round(portfolio.reduce((sum, item) => sum + item.totalScore, 0) / portfolio.length)
    : 0;

  const { currentStreak, isTodayCompleted } = calculateStreakDays(portfolio);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-3 border border-amber-500/30">
            <Award className="w-3.5 h-3.5" /> 檢定檔案與證書庫
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            考生的檢定歷程與榮譽證書
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-2xl">
            收錄您完成之各等級華語作文檢定紀錄、評核結果細項與數位合格證書。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Consecutive Streak Badge */}
          <div className="bg-slate-950/90 px-4 py-3 rounded-2xl border border-amber-500/40 text-right flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-amber-500 to-orange-500 text-slate-950 rounded-xl font-bold animate-pulse">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="text-[11px] text-amber-300 block font-bold">
                連續打卡天數 {isTodayCompleted ? '(今日已達成)' : '(今日待挑戰)'}
              </span>
              <span className="text-2xl font-black text-amber-400 font-mono">
                {currentStreak} <span className="text-xs text-slate-400 font-normal">天</span>
              </span>
            </div>
          </div>

          <div className="bg-slate-950/80 px-4 py-3 rounded-2xl border border-slate-800 text-right">
            <span className="text-xs text-slate-400 block font-medium">平均測驗得分</span>
            <span className="text-2xl font-black text-indigo-400 font-mono">
              {overallAvgScore} <span className="text-xs text-slate-400 font-normal">分</span>
            </span>
          </div>
          <div className="bg-slate-950/80 px-4 py-3 rounded-2xl border border-slate-800 text-right">
            <span className="text-xs text-slate-400 block font-medium">已取得數位證書</span>
            <span className="text-2xl font-black text-amber-400 font-mono">
              {portfolio.filter((p) => p.isPassed).length} <span className="text-xs text-slate-400 font-normal">張</span>
            </span>
          </div>

          {portfolio.length > 0 && (
            <button
              onClick={handleExportAllRecords}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-4 py-3 rounded-2xl text-xs font-bold transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2 shrink-0 border border-amber-400"
            >
              {exportSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-slate-950" /> 已成功匯出 JSON
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" /> 匯出所有記錄
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Certificate Modal Overlay */}
      {selectedCertificate && (
        <DigitalCertificate
          evaluation={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}

      {/* Recharts Radar Section */}
      {portfolio.length > 0 && (
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
                <BarChart3 className="w-4 h-4" /> 能力數據分析
              </div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                六向維度寫作能力雷達圖
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                綜合分析審題、結構、文辭、標點、情感與等級符應六大寫作面向指標
              </p>
            </div>

            {/* Selector for comparative evaluation */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 font-medium whitespace-nowrap">對比作品：</span>
              <select
                value={selectedEssayId}
                onChange={(e) => setSelectedEssayId(e.target.value)}
                className="bg-slate-950 text-slate-200 text-xs rounded-xl px-3 py-2 border border-slate-800 focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="all">全體平均 vs 最新一次</option>
                {portfolio.map((item) => (
                  <option key={item.id} value={item.id}>
                    《{item.essayTitle.length > 12 ? item.essayTitle.substring(0, 12) + '...' : item.essayTitle}》({item.totalScore}分)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Recharts Radar Chart */}
            <div className="lg:col-span-7 h-[340px] sm:h-[380px] w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#334155" strokeDasharray="3 3" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: '#cbd5e1', fontSize: 13, fontWeight: 600 }}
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
                  <Legend
                    wrapperStyle={{ paddingTop: '10px', fontSize: '0.75rem' }}
                  />
                  <Radar
                    name="整體平均得分"
                    dataKey="整體平均得分"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.25}
                  />
                  <Radar
                    name={selectedEssayId !== 'all' ? '當前選取作品' : '最新一次得分'}
                    dataKey={selectedEssayId !== 'all' ? '當前選取作品' : '最新一次得分'}
                    stroke="#6366f1"
                    fill="#6366f1"
                    fillOpacity={0.35}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Analysis Stats Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                  <Sparkles className="w-4 h-4 text-amber-400" /> 優勢寫作領域
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-bold text-white">{highest?.label || '尚無數據'}</span>
                  <span className="text-sm font-mono font-bold text-amber-400">{highest?.avg || 0} / 100分</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  目前在「{highest?.label}」發揮最為優異，請繼續保持此強項寫作特色。
                </p>
              </div>

              <div className="bg-slate-950/70 p-4 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-indigo-400">
                  <TrendingUp className="w-4 h-4 text-indigo-400" /> 具備提升潛力維度
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-lg font-bold text-white">{lowest?.label || '尚無數據'}</span>
                  <span className="text-sm font-mono font-bold text-indigo-400">{lowest?.avg || 0} / 100分</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  建議下階段練習著重加強「{lowest?.label}」，可藉由範文剖析與點撥技巧進行突破。
                </p>
              </div>

              {/* Quick Dimension Breakdown Table */}
              <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80">
                <span className="text-xs font-bold text-slate-300 mb-3 block">六大維度平均指標</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {DIMENSION_CONFIG.map((dim) => {
                    const score = Math.round(
                      portfolio.reduce((sum, item) => sum + (item.dimensionScores?.[dim.key] || 0), 0) / portfolio.length
                    );
                    return (
                      <div key={dim.key} className="flex items-center justify-between bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800/60">
                        <span className="text-slate-400">{dim.label}</span>
                        <span className="font-mono font-bold text-amber-300">{score}分</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Smart Writing Analysis & Recommendations Section */}
      {portfolio.length > 0 && <SmartWritingAnalysis portfolio={portfolio} />}

      {/* AI Learning Path & 4-Week Study Schedule */}
      <LearningPathPlanner portfolio={portfolio} />

      {/* Writing Style Radar & Genre Preference Dashboard */}
      {portfolio.length > 0 && <WritingStyleRadar portfolio={portfolio} />}

      {/* Vocabulary Diversity & Overused Words Dashboard */}
      {portfolio.length > 0 && <VocabularyDashboard portfolio={portfolio} />}

      {/* Achievements and Medals Section */}
      <AchievementBadges portfolio={portfolio} />

      {/* List of Saved Records */}
      {portfolio.length === 0 ? (
        <div className="bg-slate-900/60 rounded-3xl p-12 text-center border border-slate-800 space-y-4">
          <Award className="w-16 h-16 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-200">尚無存檔的檢定紀錄</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            在「作文檢定」完成作文評核後，點擊「存入檢定檔案庫」即可在此處累積歷程、繪製六向雷達能力圖與列印檢定證書。
          </p>
        </div>
      ) : (
        <div>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400" /> 已評核檢定紀錄 ({portfolio.length} 篇)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item) => {
              const levelInfo = CERTIFICATION_LEVELS.find((l) => l.id === item.level) || CERTIFICATION_LEVELS[1];
              return (
                <div
                  key={item.id}
                  className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-slate-700 transition-all shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {levelInfo.name}
                      </span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${item.isPassed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                        {item.gradeLevel} ({item.totalScore}分)
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1">《{item.essayTitle}》</h3>
                    <p className="text-xs text-slate-400 mb-4 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" /> {new Date(item.issuedAt).toLocaleDateString('zh-TW')} · 考生：{item.authorName}
                    </p>

                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed mb-4 bg-slate-950/60 p-3 rounded-lg">
                      {item.generalSummary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSelectEvaluation(item)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> 報告
                      </button>

                      {item.isPassed && (
                        <button
                          onClick={() => setSelectedCertificate(item)}
                          className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 shadow"
                        >
                          <Award className="w-3.5 h-3.5" /> 證書
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => onDeleteRecord(item.id)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors"
                      title="刪除此紀錄"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

