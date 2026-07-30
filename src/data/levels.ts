import { LevelConfig, PromptPreset } from '../types';

export const CERTIFICATION_LEVELS: LevelConfig[] = [
  {
    id: 'basic',
    name: '初級檢定',
    subTitle: '國小低中年級 (1~3年級)',
    targetAudience: '適合作文初學者、基礎敘事培養',
    minWords: 200,
    maxWords: 350,
    passingScore: 60,
    badgeColor: 'emerald',
    gradient: 'from-emerald-500 to-teal-600',
    focusDescription: '著重語句通順、標點正確、通順述說生活經歷與基礎描述。',
    criteria: [
      '用字與標點符號基本正確，無大量錯別字',
      '句子完整通順，能敘述一件具體事物',
      '具備基本段落概念 (開頭、過程、結尾)',
      '能表達個人真實感受與觀察'
    ]
  },
  {
    id: 'intermediate',
    name: '中級檢定',
    subTitle: '國小高年級 (4~6年級)',
    targetAudience: '具備基礎寫作經驗者、修辭積累期',
    minWords: 400,
    maxWords: 550,
    passingScore: 65,
    badgeColor: 'blue',
    gradient: 'from-blue-500 to-indigo-600',
    focusDescription: '著重段落拓展、細節描寫、感官修辭與抒情敘事能力。',
    criteria: [
      '結構完整，分段合理，過渡順暢',
      '善用五感描寫 (視覺、聽覺、觸覺等) 豐富文采',
      '能運用基礎修辭 (譬喻、擬人、排比)',
      '文章中心思想明確，抒情真摯'
    ]
  },
  {
    id: 'upper_intermediate',
    name: '中高級檢定',
    subTitle: '國中階段 (7~9年級 / 會考等級)',
    targetAudience: '準備國中會考、議論與敘事並重階段',
    minWords: 600,
    maxWords: 750,
    passingScore: 70,
    badgeColor: 'purple',
    gradient: 'from-purple-500 to-violet-600',
    focusDescription: '著重審題立意深遠、論據舉例、因果邏輯與承轉合思考。',
    criteria: [
      '審題精準，能發掘題目深層意涵',
      '議論有理有據，敘事情景交融',
      '段落連結嚴密，起承轉合層次分明',
      '詞彙豐富，展現個人獨特觀察與反思'
    ]
  },
  {
    id: 'advanced',
    name: '高級檢定',
    subTitle: '高中階段 (10~12年級 / 學測分科等級)',
    targetAudience: '準備高中學測國寫、深層思辨與文采昇華',
    minWords: 800,
    maxWords: 1000,
    passingScore: 75,
    badgeColor: 'amber',
    gradient: 'from-amber-500 to-orange-600',
    focusDescription: '著重思辨深度、修辭藝術、人文關懷與邏輯辯證風格。',
    criteria: [
      '具哲學或思辨深度，能提出獨到見解',
      '修辭流暢自然，句式變化豐富，文氣貫通',
      '融會貫通古今例證或當代社會議題',
      '結構成熟，風格鮮明，具感染力'
    ]
  },
  {
    id: 'expert',
    name: '專家級檢定',
    subTitle: '大專院校 / 文藝創作者 / 教師資格',
    targetAudience: '文學創作、專業評論、典雅美學極致',
    minWords: 1000,
    maxWords: 1500,
    passingScore: 80,
    badgeColor: 'rose',
    gradient: 'from-rose-500 to-red-700',
    focusDescription: '著重美學風格、宏觀格局、典故靈活、深層美學與哲學凝練。',
    criteria: [
      '文采斐然，行文兼具典雅與當代美學',
      '布局巧思獨創，能打破常態結構形成個人風格',
      '典故、理論與感悟渾然天成',
      '思想宏闊，展現極高之文學審美與人文素養'
    ]
  }
];

export const PROMPT_PRESETS: PromptPreset[] = [
  {
    id: 'basic-1',
    title: '我最難忘的一天',
    level: 'basic',
    genre: 'narrative',
    description: '請回想過往生活中讓你印象最深刻、最高興或最特別的一天，寫下那天發生的事情與你的心情。',
    writingTips: [
      '先寫那天是什麼日子，在哪裡發生',
      '接著詳細描寫事情發生的經過',
      '最後寫出這一天為什麼讓你最難忘，你學到了什麼'
    ],
    minWords: 200,
    maxWords: 350,
    sampleOutlines: [
      '第一段：點出這難忘的一天是什麼時候（例如：去年暑假的海邊之旅）。',
      '第二段：敘述當天發生的精彩情節（看海浪、堆沙堡、遇到的小插曲）。',
      '第三段：結尾抒發心情與感想（希望下次還能再去，永遠記住這一天的快樂）。'
    ],
    exemplarExcerpt: '陽光灑在金黃色的沙灘上，浪花像一隻隻活潑的小狗衝向腳丫。那天我和爸爸媽媽一起去海邊，這是我長大以來最難忘的一天。'
  },
  {
    id: 'basic-2',
    title: '我的好朋友',
    level: 'basic',
    genre: 'narrative',
    description: '寫一位你最親近的外貌、性格特色與你們相處的溫馨故事。',
    writingTips: [
      '描寫朋友的外貌特徵（如笑起來有酒窩、眼睛大大的）',
      '舉一個你們互相幫忙或一起玩的具體小故事',
      '表達你對這份友誼的珍惜'
    ],
    minWords: 200,
    maxWords: 350,
    sampleOutlines: [
      '第一段：介紹好朋友的名字與外貌性格特徵。',
      '第二段：寫一件印象最深刻的相處事件（如我跌倒時他扶我起來）。',
      '第三段：對朋友說的話與未來的期許。'
    ]
  },
  {
    id: 'intermediate-1',
    title: '那一次，我學會了勇敢',
    level: 'intermediate',
    genre: 'narrative',
    description: '生活中常會遇到令人膽怯或猶豫的時刻。請分享你克服恐懼、展現勇氣的經歷，並描寫內心的轉變過程。',
    writingTips: [
      '詳細描寫面對困難時的緊張與不安（使用身體反應如心跳加速、手心冒汗）',
      '寫出觸發你決定「勇往直前」的關鍵原因或他人的鼓勵',
      '總結這次經驗帶給你的成長與自信'
    ],
    minWords: 400,
    maxWords: 550,
    sampleOutlines: [
      '開端：說明讓你感到害怕的情境（如第一次上台演講、獨自留在黑夜中）。',
      '發展：描寫內心挣扎與退縮的心理活動。',
      '轉折：關鍵事件或一句話鼓舞了你，讓你跨出第一步。',
      '結尾：成功後的喜悅與對「勇敢」的新定義。'
    ]
  },
  {
    id: 'intermediate-2',
    title: '雨中的風景',
    level: 'intermediate',
    genre: 'lyric',
    description: '下雨時的世界別有一番風味。請運用視覺、聽覺、觸覺等描寫雨中的景致，並融入自己的心情。',
    writingTips: [
      '善用譬喻與擬人修辭（如「雨滴在傘頂跳芭蕾」）',
      '由遠及近、由大到小描寫景物變化',
      '將雨景與個人的情感、體悟巧妙結合'
    ],
    minWords: 400,
    maxWords: 550,
    sampleOutlines: [
      '第一段：下雨前天空的變化與空氣中的氣味。',
      '第二段：雨勢變大時，街景、行人與雨聲交織的畫面。',
      '第三段：雨漸漸停歇時的景物與清新感受。',
      '第四段：雨中風景帶給自己的心靈洗滌與思考。'
    ]
  },
  {
    id: 'upper-1',
    title: '面對選擇時的智慧',
    level: 'upper_intermediate',
    genre: 'argumentative',
    description: '人生的道路充滿分岔路口，每一個選擇都牽動著未來的方向。請結合個人經驗或社會現象，探討如何做出明智的抉擇。',
    writingTips: [
      '釐清「選擇」與「承擔」的關係',
      '舉出具體實例（個人經歷或名人事例）作為議論支撐',
      '論述如何擺脫從眾心理、認清自我價值的選擇策略'
    ],
    minWords: 600,
    maxWords: 750,
    sampleOutlines: [
      '引論：人生是由無數個選擇交織而成的網絡，選擇考驗價值觀。',
      '本論一：敘述自己或他人曾面臨重大選擇時的迷惘與考量。',
      '本論二：分析衝動選擇與理性評估的差異，點出「不後悔」的智慧。',
      '結論：總結面對選擇時應持有的勇氣與負責態度。'
    ]
  },
  {
    id: 'upper-2',
    title: '改變我的一句話',
    level: 'upper_intermediate',
    genre: 'narrative',
    description: '一句簡短的話語，有時能點亮暗夜中的迷途者。請分享一句對你影響深遠的話，並說明它如何影響你的態度或行為。',
    writingTips: [
      '交代說這句話的人以及當時背景脈絡',
      '對比聽這句話「之前」與「之後」的思想行為轉變',
      '深刻點出這句話帶給你的價值信念與人生啟示'
    ],
    minWords: 600,
    maxWords: 750,
    sampleOutlines: [
      '第一段：引出這句話，並點明它對自己的特殊意義。',
      '第二段：回憶當時面臨的困境或挫折（之前的心態）。',
      '第三段：這句話出現的契機，以及它如何在心中引發震盪。',
      '第四段：實踐這句話後的具體改變與收穫。',
      '第五段：總結這句話將繼續指引未來的人生方向。'
    ]
  },
  {
    id: 'advanced-1',
    title: '論科技發達對人際距離的重塑',
    level: 'advanced',
    genre: 'argumentative',
    description: '當代社群媒體與AI技術讓千里的聯繫近在咫尺，卻也常讓人感到「近在咫尺卻遠在天邊」。請深度論述科技如何重塑人類的社交形態與心靈距離。',
    writingTips: [
      '採用「正反合」結構，避免單向偏激議論',
      '引用當代現象（如低頭族、數位孤獨、虛擬社交陪伴）深化論點',
      '提出科技時代下重拾真實溫度與人性連結的解方'
    ],
    minWords: 800,
    maxWords: 1000,
    sampleOutlines: [
      '破題：科技打破空間藩籬，卻可能築起心靈高牆。',
      '論證一：數位串流與即時通訊帶來的便捷性與資訊共享紅利。',
      '論證二：過度依賴屏幕導致的注意力碎片化、情感表象化與孤獨感增強。',
      '辯證：科技為工具，核心在於人的自律與對真實互動的追求。',
      '結語：主張在虛擬與現實間尋求平衝，重塑深層的人際共鳴。'
    ]
  },
  {
    id: 'advanced-2',
    title: '鏡子與反思',
    level: 'advanced',
    genre: 'lyric',
    description: '鏡子能照出容貌，也能折射出心靈與社會的百態。請以「鏡子」為象徵，書寫關於自我觀察、心靈覺察或時代鏡像的深刻感受。',
    writingTips: [
      '將實物「鏡子」轉化為抽象象徵（他人、逆境、歷史）',
      '運用精煉且具意象感的文句構築情境',
      '展現從外在觀察深入內省的哲學思考層次'
    ],
    minWords: 800,
    maxWords: 1000,
    sampleOutlines: [
      '起：由實體鏡子的日常觀察切入，引發對「映照」本質的聯想。',
      '承：將鏡子延伸為「身邊的人」或「遭遇的挫折」，如何照見自己的盲點。',
      '轉：探討人們往往害怕面對真實鏡像中的殘缺，卻只有接納方能超越。',
      '合：結語凝練個人對生命真實樣貌的坦然與自我和解。'
    ]
  },
  {
    id: 'expert-1',
    title: '靜水流深——談謙遜與生命的積澱',
    level: 'expert',
    genre: 'lyric',
    description: '水靜而極深，木靜而根深。真正的強大往往不張揚，而是內斂凝重。請以「靜水流深」為題，融會古典哲思與現代體悟，創作一篇具人文深度之散文。',
    writingTips: [
      '鎔鑄古典意象（如道家上善若水、儒家君子溫潤如玉）',
      '文字兼具張力與典雅，結構布局兼顧藝術感染力',
      '展現對生命本質、名利浮躁的超越與深刻關懷'
    ],
    minWords: 1000,
    maxWords: 1500,
    sampleOutlines: [
      '序曲：水流之聲與喧囂當代的對照，導出「靜水流深」的美學境界。',
      '意象鋪陳：自然界中滔滔大江與深潭之靜的空間與時間感受。',
      '人文關照：歷史長河中那些真正沉穩厚重靈魂之選擇（如東坡赤壁、陶潛歸隱）。',
      '現代省思：針對當代社群浮躁、急於張揚之現象的哲學審視。',
      '終曲：個人心境之凝練，昇華為生命的永恆追求。'
    ]
  }
];
