// EJU 日本留学考试 & JLPT 日语能力考试 数据
// 数据来源：JASSO官网、JLPT官网

export interface ExamSession {
  session: string;
  examDate: string;
  applicationStart: string;
  applicationEnd: string;
  admitCardDate: string;
  scoreReleaseDate: string;
}

export interface EJUSubject {
  name: string;
  nameJa: string;
  duration: number;  // 分钟
  scoreRange: string;
  description: string;
  sections?: string[];
  notes?: string;
}

export interface JLPTLevel {
  level: string;
  description: string;
  vocabulary: string;
  kanjiCount: string;
  readingSpeed: string;
  passScore: string;
  totalScore: string;
  sections: { name: string; score: string }[];
  universityRequirement: string;
}

// EJU 2026年度考试日程
export const ejuSessions2026: ExamSession[] = [
  {
    session: "2026年第1回",
    examDate: "2026年6月21日（周日）",
    applicationStart: "2026年2月16日",
    applicationEnd: "2026年3月12日",
    admitCardDate: "2026年5月22日",
    scoreReleaseDate: "2026年7月28日"
  },
  {
    session: "2026年第2回",
    examDate: "2026年11月8日（周日）",
    applicationStart: "2026年7月6日",
    applicationEnd: "2026年7月30日",
    admitCardDate: "2026年10月16日",
    scoreReleaseDate: "2026年12月15日"
  }
];

// EJU 2025年度考试日程（参考）
export const ejuSessions2025: ExamSession[] = [
  {
    session: "2025年第1回",
    examDate: "2025年6月15日（周日）",
    applicationStart: "2025年2月10日",
    applicationEnd: "2025年3月6日",
    admitCardDate: "2025年5月23日",
    scoreReleaseDate: "2025年7月23日"
  },
  {
    session: "2025年第2回",
    examDate: "2025年11月9日（周日）",
    applicationStart: "2025年7月7日",
    applicationEnd: "2025年7月31日",
    admitCardDate: "2025年10月24日",
    scoreReleaseDate: "2025年12月17日"
  }
];

// EJU 考试科目详情
export const ejuSubjects: EJUSubject[] = [
  {
    name: "日语",
    nameJa: "日本語",
    duration: 125,
    scoreRange: "读解·听力·听读 0-400分 + 写作 0-50分",
    description: "测试在日本大学学习所需的学术日语能力，包括读解、听力、听读理解及写作四个部分。",
    sections: [
      "写作（Writing）：30分钟，命题作文",
      "读解（Reading）：40分钟，阅读理解",
      "听力·听读（Listening & Listening-Reading）：55分钟"
    ],
    notes: "仅以日语作答，不可选择英语。文系学部通常要求日语成绩达到280分以上。"
  },
  {
    name: "理科",
    nameJa: "理科",
    duration: 80,
    scoreRange: "0-200分（各科各100分）",
    description: "测试理工系学部所需的基础理科学力，包括物理、化学、生物三科，考生从中选择两科作答。",
    sections: [
      "物理（Physics）：力学、电磁学、波动、热力学",
      "化学（Chemistry）：无机化学、有机化学、化学平衡",
      "生物（Biology）：细胞、遗传、生态、进化"
    ],
    notes: "理科与综合科目不可同时报考。2026年起使用修订版大纲。"
  },
  {
    name: "综合科目",
    nameJa: "総合科目（日本と世界）",
    duration: 80,
    scoreRange: "0-200分",
    description: "测试文系学部所需的综合学力，涵盖政治、经济、社会、历史、地理等领域的思考与逻辑能力。",
    sections: [
      "政治·经济（Politics & Economics）",
      "历史（History）：日本史、世界史",
      "地理（Geography）"
    ],
    notes: "综合科目与理科不可同时报考。2026年起科目名称调整为「日本と世界」。"
  },
  {
    name: "数学",
    nameJa: "数学",
    duration: 80,
    scoreRange: "0-200分",
    description: "测试大学学习所需的基础数学能力，分为数学1（文系）和数学2（理系）两个课程，考生根据志愿院校要求选择。",
    sections: [
      "数学1（Course 1）：适合文系及对数学要求较低的理系，范围较窄",
      "数学2（Course 2）：适合理工系，包含微积分、矩阵、复数等高难度内容"
    ],
    notes: "2026年起使用修订版大纲，难度有所调整。"
  }
];

// EJU 考试当天时间表
export const ejuDaySchedule = [
  { time: "08:30", event: "第一节开始", subject: "日语（写作·读解·听力）", duration: "约125分钟" },
  { time: "约11:00", event: "第一节结束", subject: "—", duration: "—" },
  { time: "12:30", event: "第二节开始", subject: "理科 / 综合科目（二选一）", duration: "约80分钟" },
  { time: "约14:00", event: "第二节结束", subject: "—", duration: "—" },
  { time: "14:40", event: "第三节开始", subject: "数学（数学1或数学2）", duration: "约80分钟" },
  { time: "约16:10", event: "第三节结束", subject: "—", duration: "—" }
];

// EJU 报名费（2026年度）
export const ejuFees = {
  japan: {
    oneSubject: "12,000日元（含税）",
    twoOrThreeSubjects: "23,000日元（含税）"
  }
};

// EJU 考点（日本国内）
export const ejuVenuesJapan = [
  "北海道（札幌）", "宫城（仙台）", "群马", "埼玉", "千叶",
  "东京", "神奈川（横滨）", "石川/富山/福井", "静冈",
  "爱知（名古屋）", "京都/滋贺", "大阪", "兵库（神户）",
  "冈山/广岛", "高知", "福冈", "冲绳"
];



// JLPT 各级别详情
export const jlptLevels: JLPTLevel[] = [
  {
    level: "N1",
    description: "能够理解广泛情境下使用的日语",
    vocabulary: "约10,000词",
    kanjiCount: "约2,000字",
    readingSpeed: "能读懂报纸、杂志、评论等复杂文章",
    passScore: "100分（满分180分）",
    totalScore: "180分",
    sections: [
      { name: "语言知识（文字·词汇·语法）", score: "0-60分" },
      { name: "阅读", score: "0-60分" },
      { name: "听力", score: "0-60分" }
    ],
    universityRequirement: "东大、京大、早庆等顶尖院校通常要求N1，且需配合EJU日语高分"
  },
  {
    level: "N2",
    description: "能够理解日常情境下使用的日语，以及较广泛情境下的日语",
    vocabulary: "约6,000词",
    kanjiCount: "约1,000字",
    readingSpeed: "能读懂报纸、杂志的主要内容",
    passScore: "90分（满分180分）",
    totalScore: "180分",
    sections: [
      { name: "语言知识（文字·词汇·语法）", score: "0-60分" },
      { name: "阅读", score: "0-60分" },
      { name: "听力", score: "0-60分" }
    ],
    universityRequirement: "大多数国立大学及GMARCH级私立大学要求N2，部分院校接受N2出愿"
  },
  {
    level: "N3",
    description: "能够理解日常情境下使用的日语",
    vocabulary: "约3,700词",
    kanjiCount: "约650字",
    readingSpeed: "能读懂日常话题的文章",
    passScore: "95分（满分180分）",
    totalScore: "180分",
    sections: [
      { name: "语言知识（文字·词汇）", score: "0-60分" },
      { name: "语言知识（语法）·阅读", score: "0-60分" },
      { name: "听力", score: "0-60分" }
    ],
    universityRequirement: "部分私立大学接受N3出愿，但竞争力较弱，建议以N2为目标"
  },
  {
    level: "N4",
    description: "能够理解基本日语",
    vocabulary: "约1,500词",
    kanjiCount: "约300字",
    readingSpeed: "能读懂日常话题的简单文章",
    passScore: "90分（满分180分）",
    totalScore: "180分",
    sections: [
      { name: "语言知识（文字·词汇）", score: "0-60分" },
      { name: "语言知识（语法）·阅读", score: "0-60分" },
      { name: "听力", score: "0-60分" }
    ],
    universityRequirement: "一般不满足大学入学要求，建议继续提升至N2或N1"
  },
  {
    level: "N5",
    description: "能够理解基础日语",
    vocabulary: "约800词",
    kanjiCount: "约100字",
    readingSpeed: "能读懂平假名、片假名及简单汉字写成的文章",
    passScore: "80分（满分180分）",
    totalScore: "180分",
    sections: [
      { name: "语言知识（文字·词汇）", score: "0-60分" },
      { name: "语言知识（语法）·阅读", score: "0-60分" },
      { name: "听力", score: "0-60分" }
    ],
    universityRequirement: "不满足大学入学要求，为入门级别"
  }
];

// JLPT 2026年度考试日程
export const jlptSessions2026 = [
  {
    session: "2026年第1回",
    examDate: "2026年7月5日（周日）",
    applicationPeriod: "约2026年3月～4月（以官网公告为准）",
    scoreReleaseDate: "约2026年9月（以官网公告为准）",
    levels: "N1～N5",
    note: "部分海外城市仅设第1回考试"
  },
  {
    session: "2026年第2回",
    examDate: "2026年12月6日（周日）",
    applicationPeriod: "约2026年8月～9月（以官网公告为准）",
    scoreReleaseDate: "约2027年2月（以官网公告为准）",
    levels: "N1～N5",
    note: "部分海外城市仅设第2回考试"
  }
];

// EJU 分数参考线（主要院校）
export const ejuScoreReference = [
  { university: "东京大学", faculty: "工学部", japanese: "320+", science: "180+", math: "180+", note: "参考值，以官方公告为准" },
  { university: "东京大学", faculty: "文学部", japanese: "340+", comprehensive: "180+", math: "—", note: "参考值" },
  { university: "京都大学", faculty: "工学部", japanese: "320+", science: "170+", math: "170+", note: "参考值" },
  { university: "早稻田大学", faculty: "政治经济学部", japanese: "340+", comprehensive: "170+", math: "160+", note: "参考值，竞争极激烈" },
  { university: "早稻田大学", faculty: "基干理工学部", japanese: "320+", science: "160+", math: "170+", note: "参考值" },
  { university: "大阪大学", faculty: "工学部", japanese: "330+", science: "155+", math: "165+", note: "参考值" },
  { university: "东北大学", faculty: "工学部", japanese: "320+", science: "150+", math: "160+", note: "参考值" },
  { university: "明治大学", faculty: "商学部", japanese: "340+", comprehensive: "150+", math: "150+", note: "参考值" }
];
