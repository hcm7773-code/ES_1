import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, Modality } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to instantiate Gemini AI client
function getGeminiAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is required');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Level criteria dictionary for system instructions
const LEVEL_CRITERIA_MAP: Record<string, { name: string; minWords: number; maxWords: number; passingScore: number; criteria: string }> = {
  basic: {
    name: '初級檢定 (國小低中年級 1~3年級)',
    minWords: 200,
    maxWords: 350,
    passingScore: 60,
    criteria: '句型完整、標點符號正確、能清楚敘述一件生活小事或經歷，具備基礎開頭與結尾概念。字數建議200~350字。',
  },
  intermediate: {
    name: '中級檢定 (國小高年級 4~6年級)',
    minWords: 400,
    maxWords: 550,
    passingScore: 65,
    criteria: '結構分明（分段合理）、善用五感描寫與基礎修辭（譬喻、擬人、排比），內容真摯，字數建議400~550字。',
  },
  upper_intermediate: {
    name: '中高級檢定 (國中階段 7~9年級 / 會考等級)',
    minWords: 600,
    maxWords: 750,
    passingScore: 70,
    criteria: '審題精準、論據或情景描寫充實、起承轉合層次清晰、詞彙豐富具獨到觀察與反思，字數建議600~750字。',
  },
  advanced: {
    name: '高級檢定 (高中階段 10~12年級 / 學測分科等級)',
    minWords: 800,
    maxWords: 1000,
    passingScore: 75,
    criteria: '思想具思辨深度與哲學感悟、文辭流暢典雅、句式富變化、結構嚴謹且文氣貫通，字數建議800~1000字。',
  },
  expert: {
    name: '專家級檢定 (大專院校 / 文藝創作者 / 專業教師)',
    minWords: 1000,
    maxWords: 1500,
    passingScore: 80,
    criteria: '文采斐然、美學風格鮮明、布局巧思獨到、典故哲思融會貫通、具極高藝術感染力與人文關懷，字數建議1000~1500字。',
  },
};

// API: Essay Evaluation & Certification Endpoint
app.post('/api/evaluate', async (req, res) => {
  try {
    const { title, content, level, genre, authorName } = req.body;

    if (!title || !content || !level) {
      return res.status(400).json({ error: '請提供完整的作文題目、內文與檢定等級。' });
    }

    const ai = getGeminiAI();
    const levelInfo = LEVEL_CRITERIA_MAP[level] || LEVEL_CRITERIA_MAP['intermediate'];

    const prompt = `
你是一位專業華語作文評審專家與語文教育碩博士導師。
請針對以下提交之作文進行【${levelInfo.name}】的客觀、細致且具鼓勵性的專業評分與審核批改。

【應考資訊】
- 作文題目：《${title}》
- 應考者姓名：${authorName || '匿名考生'}
- 檢定等級：${levelInfo.name} (合格門檻：${levelInfo.passingScore}分)
- 文體類別：${genre || '通用文體'}
- 該等級評審標準：${levelInfo.criteria}

【作文全文內容】
${content}

【評分與批改規範】
1. 依據六大維度進行 0-100 分量化評分：
   - 審題立意 (theme)
   - 結構組織 (structure)
   - 文辭修辭 (diction)
   - 標點錯字 (punctuation)
   - 情感思想 (depth)
   - 篇幅與等級符應度 (levelFit)
2. 計算加權總分 (0-100)，並給予評級：
   - 總分 >= 90: '特優'
   - 總分 >= 80: '優等'
   - 總分 >= ${levelInfo.passingScore}: '合格'
   - 總分 < ${levelInfo.passingScore}: '未通過'
   - isPassed: 總分 >= ${levelInfo.passingScore}
3. 給予簡潔且精準的總評語 (generalSummary)（繁體中文，約150-250字）。
4. 列出 3-4 項主要優點 (strengths) 與 3-4 項具體改進建議 (areasForImprovement)。
5. 進行【逐段精細批改 (paragraphCorrections)】：針對每一個原始段落，提供潤飾優化後的段落，並寫下段落點評。
6. 提供【句級修訂標註 (annotations)】：找出文章中的錯別字(typo)、語病(grammar)、修辭升級(rhetoric)或佳句佳段(praise)。
7. 提供一份【滿分升級範文 (polishedVersion)】：將原文章升華為該檢定等級的頂級示範範文。
8. 產生唯一檢定證書編號 (certificateId)，格式如：CERT-2026-${level.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}。

注意：所有回應內容必須為【繁體中文】。
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            essayTitle: { type: Type.STRING },
            authorName: { type: Type.STRING },
            level: { type: Type.STRING },
            genre: { type: Type.STRING },
            wordCount: { type: Type.INTEGER },
            totalScore: { type: Type.INTEGER },
            gradeLevel: { type: Type.STRING, enum: ['特優', '優等', '合格', '未通過'] },
            isPassed: { type: Type.BOOLEAN },
            dimensionScores: {
              type: Type.OBJECT,
              properties: {
                theme: { type: Type.INTEGER },
                structure: { type: Type.INTEGER },
                diction: { type: Type.INTEGER },
                punctuation: { type: Type.INTEGER },
                depth: { type: Type.INTEGER },
                levelFit: { type: Type.INTEGER },
              },
              required: ['theme', 'structure', 'diction', 'punctuation', 'depth', 'levelFit'],
            },
            generalSummary: { type: Type.STRING },
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            areasForImprovement: { type: Type.ARRAY, items: { type: Type.STRING } },
            paragraphCorrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  paragraphIndex: { type: Type.INTEGER },
                  originalParagraph: { type: Type.STRING },
                  revisedParagraph: { type: Type.STRING },
                  comments: { type: Type.STRING },
                },
                required: ['paragraphIndex', 'originalParagraph', 'revisedParagraph', 'comments'],
              },
            },
            annotations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  originalText: { type: Type.STRING },
                  suggestedText: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['typo', 'grammar', 'rhetoric', 'structure', 'praise'] },
                  explanation: { type: Type.STRING },
                },
                required: ['id', 'originalText', 'suggestedText', 'type', 'explanation'],
              },
            },
            suggestedTitle: { type: Type.STRING },
            polishedVersion: { type: Type.STRING },
            modelEssayHighlight: { type: Type.STRING },
            certificateId: { type: Type.STRING },
          },
          required: [
            'essayTitle',
            'authorName',
            'level',
            'genre',
            'wordCount',
            'totalScore',
            'gradeLevel',
            'isPassed',
            'dimensionScores',
            'generalSummary',
            'strengths',
            'areasForImprovement',
            'paragraphCorrections',
            'annotations',
            'polishedVersion',
            'modelEssayHighlight',
            'certificateId',
          ],
        },
      },
    });

    const resultJson = JSON.parse(response.text || '{}');
    resultJson.id = 'eval-' + Date.now();
    resultJson.issuedAt = new Date().toISOString();

    // Ensure accurate word count for Chinese characters
    resultJson.wordCount = content.replace(/\s+/g, '').length;

    // Fallbacks for array and object fields
    resultJson.strengths = resultJson.strengths || [];
    resultJson.areasForImprovement = resultJson.areasForImprovement || [];
    resultJson.paragraphCorrections = resultJson.paragraphCorrections || [];
    resultJson.annotations = resultJson.annotations || [];
    resultJson.dimensionScores = {
      theme: resultJson.dimensionScores?.theme ?? 80,
      structure: resultJson.dimensionScores?.structure ?? 80,
      diction: resultJson.dimensionScores?.diction ?? 80,
      punctuation: resultJson.dimensionScores?.punctuation ?? 80,
      depth: resultJson.dimensionScores?.depth ?? 80,
      levelFit: resultJson.dimensionScores?.levelFit ?? 80,
    };

    res.json(resultJson);
  } catch (err: any) {
    console.error('Evaluate Error:', err);
    res.status(500).json({ error: err.message || '評估過程中發生錯誤，請稍後再試。' });
  }
});

// API: AI Dynamic Prompt Generator Endpoint
app.post('/api/generate-prompt', async (req, res) => {
  try {
    const { level, genre, keyword } = req.body;
    const ai = getGeminiAI();
    const levelInfo = LEVEL_CRITERIA_MAP[level] || LEVEL_CRITERIA_MAP['intermediate'];

    const prompt = `
請為【${levelInfo.name}】設計一個具吸引力、符合華語作文檢定規範的作文題目。
${keyword ? `主題關鍵字或方向：${keyword}` : ''}
${genre ? `指定文體類別：${genre}` : ''}

請回應 JSON 格式，包含：
- title: 題目名稱
- level: ${level}
- genre: 文體 (narrative/lyric/expository/argumentative/practical)
- description: 題目引導語與說明 (約 80-120 字)
- writingTips: 3點寫作提示
- minWords: ${levelInfo.minWords}
- maxWords: ${levelInfo.maxWords}
- sampleOutlines: 3-4 段落寫作大綱建議
- exemplarExcerpt: 100字精彩引導示範句
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            level: { type: Type.STRING },
            genre: { type: Type.STRING },
            description: { type: Type.STRING },
            writingTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            minWords: { type: Type.INTEGER },
            maxWords: { type: Type.INTEGER },
            sampleOutlines: { type: Type.ARRAY, items: { type: Type.STRING } },
            exemplarExcerpt: { type: Type.STRING },
          },
          required: ['title', 'level', 'genre', 'description', 'writingTips', 'minWords', 'maxWords', 'sampleOutlines', 'exemplarExcerpt'],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    result.id = 'gen-prompt-' + Date.now();
    res.json(result);
  } catch (err: any) {
    console.error('Generate Prompt Error:', err);
    res.status(500).json({ error: err.message || '產生題目時發生錯誤。' });
  }
});

// API: Speech Synthesis (TTS) for Essay or Critique
app.post('/api/tts', async (req, res) => {
  try {
    const { text, voice } = req.body;
    if (!text) {
      return res.status(400).json({ error: '請提供需朗讀的文字內容。' });
    }

    const ai = getGeminiAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-tts-preview',
      contents: [{ parts: [{ text: `請以流利且充滿文采情感的語調朗讀以下文章內容：\n${text.slice(0, 800)}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice || 'Kore' }, // Kore, Puck, Zephyr, Fenrir, Charon
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      return res.status(500).json({ error: '無法生成語音檔。' });
    }

    res.json({ audioBase64: base64Audio });
  } catch (err: any) {
    console.error('TTS Error:', err);
    res.status(500).json({ error: err.message || '語音合成失敗。' });
  }
});

// Start Server Setup (Vite Middleware or Static)
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
