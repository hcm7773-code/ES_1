import { EvaluationResult } from '../types';

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  category: 'wordCount' | 'score' | 'count' | 'level' | 'streak';
  iconName: string;
  requiredValue: number;
  currentValue: number;
  isUnlocked: boolean;
  unlockedAt?: string;
  rarity: '普通' | '稀有' | '史詩' | '傳說';
  badgeColor: string;
}

export function calculateAchievements(portfolio: EvaluationResult[]): {
  badges: AchievementBadge[];
  unlockedCount: number;
  totalWords: number;
  passedCount: number;
  highestScore: number;
  consecutiveIncreases: number;
} {
  const totalEssays = portfolio.length;
  const totalWords = portfolio.reduce((sum, item) => sum + (item.wordCount || 0), 0);
  const passedCount = portfolio.filter((item) => item.isPassed).length;
  const highestScore = portfolio.length > 0 ? Math.max(...portfolio.map((item) => item.totalScore || 0)) : 0;

  // Calculate consecutive score increases (chronological order)
  const sortedByDate = [...portfolio].sort(
    (a, b) => new Date(a.issuedAt).getTime() - new Date(b.issuedAt).getTime()
  );

  let maxStreak = 0;
  let currentStreak = 0;
  for (let i = 1; i < sortedByDate.length; i++) {
    if (sortedByDate[i].totalScore > sortedByDate[i - 1].totalScore) {
      currentStreak++;
      if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else {
      currentStreak = 0;
    }
  }

  // Count distinct genres
  const genresSet = new Set(portfolio.map((item) => item.genre));

  // Check advanced/expert passes
  const hasAdvancedPass = portfolio.some(
    (item) => item.isPassed && (item.level === 'advanced' || item.level === 'expert')
  );

  const badges: AchievementBadge[] = [
    {
      id: 'first_essay',
      title: '初試啼聲',
      description: '完成並存入第 1 篇華語作文檢定報告',
      category: 'count',
      iconName: 'Feather',
      requiredValue: 1,
      currentValue: Math.min(totalEssays, 1),
      isUnlocked: totalEssays >= 1,
      rarity: '普通',
      badgeColor: 'from-amber-500 to-yellow-600',
    },
    {
      id: 'essay_3',
      title: '筆耕不輟',
      description: '完成累積 3 篇以上檢定，展現持續寫作熱情',
      category: 'count',
      iconName: 'BookOpen',
      requiredValue: 3,
      currentValue: Math.min(totalEssays, 3),
      isUnlocked: totalEssays >= 3,
      rarity: '普通',
      badgeColor: 'from-blue-500 to-cyan-600',
    },
    {
      id: 'words_3000',
      title: '字斟句酌',
      description: '檢定文章累積撰寫總字數突破 3,000 字',
      category: 'wordCount',
      iconName: 'FileText',
      requiredValue: 3000,
      currentValue: Math.min(totalWords, 3000),
      isUnlocked: totalWords >= 3000,
      rarity: '普通',
      badgeColor: 'from-emerald-500 to-teal-600',
    },
    {
      id: 'words_10000',
      title: '萬字大手',
      description: '檢定文章累積撰寫總字數突破 10,000 字',
      category: 'wordCount',
      iconName: 'Sparkles',
      requiredValue: 10000,
      currentValue: Math.min(totalWords, 10000),
      isUnlocked: totalWords >= 10000,
      rarity: '稀有',
      badgeColor: 'from-indigo-500 to-purple-600',
    },
    {
      id: 'words_50000',
      title: '鴻篇巨制',
      description: '檢定文章累積撰寫總字數突破 50,000 字大關',
      category: 'wordCount',
      iconName: 'Award',
      requiredValue: 50000,
      currentValue: Math.min(totalWords, 50000),
      isUnlocked: totalWords >= 50000,
      rarity: '傳說',
      badgeColor: 'from-amber-400 via-orange-500 to-red-600',
    },
    {
      id: 'consecutive_3',
      title: '步步高升',
      description: '達成連續 3 次檢定總分持續提升',
      category: 'streak',
      iconName: 'TrendingUp',
      requiredValue: 3,
      currentValue: Math.min(maxStreak, 3),
      isUnlocked: maxStreak >= 3,
      rarity: '史詩',
      badgeColor: 'from-emerald-400 to-cyan-500',
    },
    {
      id: 'high_score_90',
      title: '金榜題名',
      description: '單次作文檢定成績達到 90 分以上高分',
      category: 'score',
      iconName: 'Trophy',
      requiredValue: 90,
      currentValue: Math.min(highestScore, 90),
      isUnlocked: highestScore >= 90,
      rarity: '史詩',
      badgeColor: 'from-yellow-400 to-amber-600',
    },
    {
      id: 'multi_genre',
      title: '全能文豪',
      description: '嘗試撰寫並檢定 3 種以上不同文體（記敘、抒情、議論、說明等）',
      category: 'level',
      iconName: 'Layers',
      requiredValue: 3,
      currentValue: Math.min(genresSet.size, 3),
      isUnlocked: genresSet.size >= 3,
      rarity: '稀有',
      badgeColor: 'from-fuchsia-500 to-pink-600',
    },
    {
      id: 'advanced_pass',
      title: '越級挑戰者',
      description: '通過「高級」或「專家級」難度的檢定標準',
      category: 'level',
      iconName: 'ShieldCheck',
      requiredValue: 1,
      currentValue: hasAdvancedPass ? 1 : 0,
      isUnlocked: hasAdvancedPass,
      rarity: '史詩',
      badgeColor: 'from-violet-500 to-purple-800',
    },
    {
      id: 'certificate_collector',
      title: '證書收藏家',
      description: '累積獲得 3 張以上國家規格數位合格證書',
      category: 'count',
      iconName: 'Medal',
      requiredValue: 3,
      currentValue: Math.min(passedCount, 3),
      isUnlocked: passedCount >= 3,
      rarity: '稀有',
      badgeColor: 'from-amber-400 to-yellow-500',
    },
  ];

  const unlockedCount = badges.filter((b) => b.isUnlocked).length;

  return {
    badges,
    unlockedCount,
    totalWords,
    passedCount,
    highestScore,
    consecutiveIncreases: maxStreak,
  };
}
