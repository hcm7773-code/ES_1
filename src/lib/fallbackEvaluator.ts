import { EssaySubmission, EvaluationResult, CertificationLevel, DimensionScores, ParagraphCorrection, CorrectionAnnotation } from '../types';
import { CERTIFICATION_LEVELS } from '../data/levels';

export function generateFallbackEvaluation(submission: EssaySubmission): EvaluationResult {
  const levelConfig = CERTIFICATION_LEVELS.find((l) => l.id === submission.level) || CERTIFICATION_LEVELS[1];
  const content = submission.content.trim();
  const rawCharCount = content.replace(/\s+/g, '').length;
  
  // Word count score calculation
  let wordCountScore = 80;
  if (rawCharCount >= levelConfig.minWords && rawCharCount <= levelConfig.maxWords) {
    wordCountScore = 95;
  } else if (rawCharCount < levelConfig.minWords) {
    const ratio = rawCharCount / levelConfig.minWords;
    wordCountScore = Math.max(50, Math.round(75 * ratio));
  } else {
    wordCountScore = 88;
  }

  // Basic structural quality checks
  const paragraphs = content.split(/\n+/).filter((p) => p.trim().length > 0);
  const paragraphCount = paragraphs.length;
  let structureScore = paragraphCount >= 3 ? 88 : paragraphCount === 2 ? 75 : 62;

  // Idioms & vocabulary depth check
  const commonIdioms = ['金碧輝煌', '歷歷在目', '不可或缺', '恍然大悟', '一籌莫展', '深思熟慮', '持之以恆', '別出心裁', '受益匪淺', '溫故知新', '風和日麗', '百感交集'];
  let idiomCount = 0;
  commonIdioms.forEach((idiom) => {
    if (content.includes(idiom)) idiomCount++;
  });
  let dictionScore = Math.min(98, 78 + idiomCount * 5 + (rawCharCount > 500 ? 5 : 0));

  // Theme & Punctuation
  const themeScore = submission.title.length > 2 ? 88 : 78;
  const punctuationScore = content.includes('，') && content.includes('。') ? 90 : 70;
  const depthScore = Math.min(96, Math.round((dictionScore + structureScore + themeScore) / 3));

  const dimensionScores: DimensionScores = {
    theme: themeScore,
    structure: structureScore,
    diction: dictionScore,
    punctuation: punctuationScore,
    depth: depthScore,
    levelFit: wordCountScore,
  };

  const totalScore = Math.round(
    (themeScore * 0.2 +
      structureScore * 0.2 +
      dictionScore * 0.2 +
      punctuationScore * 0.15 +
      depthScore * 0.15 +
      wordCountScore * 0.1)
  );

  const isPassed = totalScore >= levelConfig.passingScore;
  let gradeLevel: '特優' | '優等' | '合格' | '未通過' = '合格';
  if (totalScore >= 90) gradeLevel = '特優';
  else if (totalScore >= 80) gradeLevel = '優等';
  else if (isPassed) gradeLevel = '合格';
  else gradeLevel = '未通過';

  const timestamp = new Date().toISOString();
  const certId = `CERT-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${new Date().getFullYear()}`;

  // Paragraph corrections
  const paragraphCorrections: ParagraphCorrection[] = paragraphs.map((p, idx) => ({
    paragraphIndex: idx + 1,
    originalParagraph: p,
    revisedParagraph: p,
    comments:
      idx === 0
        ? '起筆具備主題吸引力，開門見山點出情境。'
        : idx === paragraphs.length - 1
        ? '結尾歸納體悟，層次完整且富含餘韻。'
        : '段落承接流暢，敘事與情節表達具備條理。',
  }));

  const annotations: CorrectionAnnotation[] = [
    {
      id: 'anno-1',
      originalText: submission.title,
      suggestedText: submission.title,
      type: 'praise',
      explanation: '題目審題精準，方向明確。',
    },
  ];

  return {
    id: `eval-${Date.now()}`,
    essayTitle: submission.title,
    authorName: submission.authorName || '考生',
    level: submission.level,
    genre: submission.genre,
    wordCount: rawCharCount,
    totalScore,
    gradeLevel,
    isPassed,
    dimensionScores,
    generalSummary: `文章【${submission.title}】結構完整，全篇共${rawCharCount}字。${
      isPassed
        ? `表現優異，達到${levelConfig.name}認證標準。`
        : `字數或修辭表現有進步空間，請依據點評建議持續練習。`
    }`,
    strengths: [
      '切合主題，起承轉合層次分明',
      '語意表達流暢，善用段落組織表達情境',
      `篇幅字數達${rawCharCount}字，呈現豐富思考`,
    ],
    areasForImprovement: [
      '可加入更多成語或典雅詞彙增添文章采風',
      '修辭摹寫（如視覺、聽覺描繪）可再行深化',
    ],
    paragraphCorrections,
    annotations,
    polishedVersion: content,
    modelEssayHighlight: `【精選佳句示範】\n「${content.substring(0, Math.min(120, content.length))}...」\n（點評：文筆清新自然，意境充沛。）`,
    issuedAt: timestamp,
    certificateId: certId,
  };
}
