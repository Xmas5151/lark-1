// 根据上传的三份 Excel 自动生成。
// 导入范围：2026年度文科（早稻田大学、明治大学已替换为2027年度最新数据）；2027年度文科/理科早稻田大学、明治大学。

export type AdmissionTier = '顶尖' | '高等级' | '中位校' | '保底校';
export type UniversityType = '国立' | '公立' | '私立';
export type Region = '北海道' | '东北' | '关东' | '中部' | '关西' | '中国' | '四国' | '九州';

export interface FacultySchedule {
  faculty: string;
  dept: string;
  examDate: string;
  interviewDate: string;
  resultDate: string;
  /** 对应 admissionTasks 中的任务 ID */
  taskId?: string;
}

export interface AdmissionEvent {
  id: string;
  university: string;
  universityBase: string;
  type: UniversityType;
  region: Region;
  tier: AdmissionTier;
  applicationStartOnline: string;
  applicationEndOnline: string;
  applicationStartDoc: string;
  applicationEndDoc: string;
  faculties: FacultySchedule[];
  /** 募集要项 PDF 或官网链接，可选 */
  recruitmentUrl?: string;
  /** 募集要项年度标注，如 "2027年度" */
  recruitmentYear?: string;
  /** 文科 / 理科 */
  track?: string;
}

export const admissionEvents: AdmissionEvent[] = [
{
    "id": "2026_文科_上智大学_0005",
    "university": "上智大学",
    "universityBase": "上智大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-07-23",
    "applicationEndOnline": "2025-08-05",
    "applicationStartDoc": "2025-07-23",
    "applicationEndDoc": "2025-08-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "神学部",
        "dept": "神学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0032"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0033"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0034"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0035"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0036"
      },
      {
        "faculty": "文学部",
        "dept": "ドイツ文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0037"
      },
      {
        "faculty": "文学部",
        "dept": "フランス文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0038"
      },
      {
        "faculty": "文学部",
        "dept": "新聞学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0039"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "教育学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0040"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "心理学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0041"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "社会学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0042"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "社会福祉学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0043"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0044"
      },
      {
        "faculty": "法学部",
        "dept": "国際関係法学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0045"
      },
      {
        "faculty": "法学部",
        "dept": "地球環境法学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0046"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0047"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0048"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0049"
      },
      {
        "faculty": "外国語学部",
        "dept": "ドイツ語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0050"
      },
      {
        "faculty": "外国語学部",
        "dept": "フランス語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0051"
      },
      {
        "faculty": "外国語学部",
        "dept": "イスパニア語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0052"
      },
      {
        "faculty": "外国語学部",
        "dept": "ロシア語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0053"
      },
      {
        "faculty": "外国語学部",
        "dept": "ポルトガル語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0054"
      },
      {
        "faculty": "総合グローバル学部",
        "dept": "総合グローバル学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09",
        "taskId": "admission-2026-文科-0055"
      }
    ]
  },
{
    "id": "2026_文科_立教大学_纯文书型_0006",
    "university": "立教大学（纯文书型）",
    "universityBase": "立教大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-01",
    "applicationEndOnline": "2025-11-10",
    "applicationStartDoc": "2025-11-01",
    "applicationEndDoc": "2025-11-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "キリスト教学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0056"
      },
      {
        "faculty": "文学部",
        "dept": "文学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0057"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0058"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0059"
      },
      {
        "faculty": "経済学部",
        "dept": "经济学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0060"
      },
      {
        "faculty": "経済学部",
        "dept": "会計ファイナンス学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0061"
      },
      {
        "faculty": "経済学部",
        "dept": "経済政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0062"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0063"
      },
      {
        "faculty": "社会学部",
        "dept": "現代文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0064"
      },
      {
        "faculty": "社会学部",
        "dept": "メデイア社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0065"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0066"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0067"
      },
      {
        "faculty": "法学部",
        "dept": "国際ビジネス法学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0068"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0069"
      },
      {
        "faculty": "観光学部",
        "dept": "交流文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0070"
      },
      {
        "faculty": "コミュニティ福祉学部",
        "dept": "福祉学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0071"
      },
      {
        "faculty": "コミュニティ福祉学部",
        "dept": "コミュニティ政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0072"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0073"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0074"
      },
      {
        "faculty": "現代心理学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0075"
      },
      {
        "faculty": "現代心理学部",
        "dept": "映像身体学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0076"
      },
      {
        "faculty": "スポーツウェルネス",
        "dept": "スポーツウェルネス学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0077"
      },
      {
        "faculty": "異文化コミュニケーション学部",
        "dept": "異文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0078"
      }
    ]
  },
{
    "id": "2026_文科_立教大学_校内考型_0007",
    "university": "立教大学（校内考型）",
    "universityBase": "立教大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-09-26",
    "applicationEndOnline": "2025-10-03",
    "applicationStartDoc": "2025-09-26",
    "applicationEndDoc": "2025-10-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "異文化コミュニケーション学部",
        "dept": "異文化コミュニケーション学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2026-12-08",
        "taskId": "admission-2026-文科-0079"
      }
    ]
  },
{
    "id": "2026_文科_关西大学_前期_0008",
    "university": "关西大学（前期）",
    "universityBase": "关西大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-08",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0080"
      },
      {
        "faculty": "文学部",
        "dept": "総合人文学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0081"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0082"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0083"
      },
      {
        "faculty": "総合情報学部",
        "dept": "総合情報学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0084"
      }
    ]
  },
{
    "id": "2026_文科_关西大学_后期_0009",
    "university": "关西大学（后期）",
    "universityBase": "关西大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-18",
    "applicationEndOnline": "2025-11-25",
    "applicationStartDoc": "2025-11-18",
    "applicationEndDoc": "2025-11-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0085"
      },
      {
        "faculty": "政策創造学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0086"
      },
      {
        "faculty": "文学部",
        "dept": "総合人文学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0087"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0088"
      },
      {
        "faculty": "人間健康学部",
        "dept": "人間健康学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0089"
      }
    ]
  },
{
    "id": "2026_文科_关西学院大学_前期_0010",
    "university": "关西学院大学（前期）",
    "universityBase": "关西学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-08-22",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-08-22",
    "applicationEndDoc": "2025-08-29",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "文化歴史学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0090"
      },
      {
        "faculty": "文学部",
        "dept": "総合心理学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0091"
      },
      {
        "faculty": "文学部",
        "dept": "文学言語学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0092"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0093"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0094"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0095"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0096"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0097"
      },
      {
        "faculty": "人間福祉学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0098"
      },
      {
        "faculty": "人間福祉学部",
        "dept": "社会企業学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0099"
      },
      {
        "faculty": "人間福祉学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0100"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0101"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科幼児教育コース",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0102"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科初等教育コース",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0103"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科教育科学コース",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0104"
      },
      {
        "faculty": "総合政策学部",
        "dept": "総合政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0105"
      },
      {
        "faculty": "総合政策学部",
        "dept": "メデイア情报学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0106"
      },
      {
        "faculty": "総合政策学部",
        "dept": "都市政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0107"
      },
      {
        "faculty": "総合政策学部",
        "dept": "国際政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14",
        "taskId": "admission-2026-文科-0108"
      }
    ]
  },
{
    "id": "2026_文科_关西学院大学_后期_0011",
    "university": "关西学院大学（后期）",
    "universityBase": "关西学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-17",
    "applicationEndOnline": "2025-11-25",
    "applicationStartDoc": "2025-11-17",
    "applicationEndDoc": "2025-11-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0109"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0110"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0111"
      },
      {
        "faculty": "総合政策学部",
        "dept": "総合政策学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0112"
      },
      {
        "faculty": "総合政策学部",
        "dept": "メデイア情報学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0113"
      },
      {
        "faculty": "総合政策学部",
        "dept": "都市政策学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0114"
      },
      {
        "faculty": "総合政策学部",
        "dept": "国際政策学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0115"
      }
    ]
  },
{
    "id": "2026_文科_同志社大学_前期_0012",
    "university": "同志社大学（前期）",
    "universityBase": "同志社大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-08-19",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-08-19",
    "applicationEndDoc": "2025-08-29",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "神学部",
        "dept": "神学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0116"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0117"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0118"
      },
      {
        "faculty": "文学部",
        "dept": "美学芸術学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0119"
      },
      {
        "faculty": "文学部",
        "dept": "文化史学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0120"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0121"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0122"
      },
      {
        "faculty": "社会学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0123"
      },
      {
        "faculty": "社会学部",
        "dept": "メデイア学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0124"
      },
      {
        "faculty": "社会学部",
        "dept": "産業関係学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0125"
      },
      {
        "faculty": "社会学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0126"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0127"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0128"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0129"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0130"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0131"
      },
      {
        "faculty": "文化情報学部",
        "dept": "文化情報学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0132"
      },
      {
        "faculty": "スポーツ健康科学部",
        "dept": "スポーツ健康科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0133"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0134"
      },
      {
        "faculty": "グローバルコミュニケーション学部",
        "dept": "グローバルコミュニケーション学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0135"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "ヨーロッパコース",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0136"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アジア・太平洋コース",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0137"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アメリカコース",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24",
        "taskId": "admission-2026-文科-0138"
      }
    ]
  },
{
    "id": "2026_文科_同志社大学_后期_0013",
    "university": "同志社大学（后期）",
    "universityBase": "同志社大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-31",
    "applicationEndOnline": "2025-11-11",
    "applicationStartDoc": "2025-10-31",
    "applicationEndDoc": "2025-11-11",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "神学部",
        "dept": "神学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0139"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0140"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0141"
      },
      {
        "faculty": "文学部",
        "dept": "美学芸術学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0142"
      },
      {
        "faculty": "文学部",
        "dept": "文化史学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0143"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0144"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0145"
      },
      {
        "faculty": "社会学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0146"
      },
      {
        "faculty": "社会学部",
        "dept": "メデイア学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0147"
      },
      {
        "faculty": "社会学部",
        "dept": "産業関係学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0148"
      },
      {
        "faculty": "社会学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0149"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0150"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0151"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0152"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0153"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0154"
      },
      {
        "faculty": "文化情报学部",
        "dept": "文化情報学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0155"
      },
      {
        "faculty": "スポーツ健康科学部",
        "dept": "スポーツ健康科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0156"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0157"
      },
      {
        "faculty": "グローバルコミュニケーション学部",
        "dept": "グローバルコミュニケーション学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0158"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "ヨーロッパコース",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0159"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アジア・太平洋コース",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0160"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アメリカコース",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0161"
      }
    ]
  },
{
    "id": "2026_文科_立命馆大学_前期_0014",
    "university": "立命馆大学（前期）",
    "universityBase": "立命馆大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-08-20",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-08-20",
    "applicationEndDoc": "2025-08-29",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0162"
      },
      {
        "faculty": "産業社会学部",
        "dept": "現代社会専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0163"
      },
      {
        "faculty": "産業社会学部",
        "dept": "メディア社会専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0164"
      },
      {
        "faculty": "産業社会学部",
        "dept": "スポーツ社会専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0165"
      },
      {
        "faculty": "産業社会学部",
        "dept": "人間福祉専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0166"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0167"
      },
      {
        "faculty": "文学部",
        "dept": "人間研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0168"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0169"
      },
      {
        "faculty": "文学部",
        "dept": "日本史研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0170"
      },
      {
        "faculty": "文学部",
        "dept": "東アジア研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0171"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0172"
      },
      {
        "faculty": "文学部",
        "dept": "地域研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0173"
      },
      {
        "faculty": "文学部",
        "dept": "国際コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0174"
      },
      {
        "faculty": "文学部",
        "dept": "言語コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0175"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0176"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0177"
      },
      {
        "faculty": "政策科学学部",
        "dept": "政策科学専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0178"
      },
      {
        "faculty": "総合心理学部",
        "dept": "総合心理学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0179"
      },
      {
        "faculty": "映像学部",
        "dept": "映像学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0180"
      },
      {
        "faculty": "経済学部",
        "dept": "国際専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0181"
      },
      {
        "faculty": "経済学部",
        "dept": "経済专攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0182"
      },
      {
        "faculty": "スポーツ健康科学学部",
        "dept": "スポーツ健康科学学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0183"
      },
      {
        "faculty": "食マネジメント学部",
        "dept": "食マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20",
        "taskId": "admission-2026-文科-0184"
      }
    ]
  },
{
    "id": "2026_文科_立命馆大学_后期_0015",
    "university": "立命馆大学（后期）",
    "universityBase": "立命馆大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-17",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-10-17",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0185"
      },
      {
        "faculty": "産業社会学部",
        "dept": "現代社会専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0186"
      },
      {
        "faculty": "産業社会学部",
        "dept": "メディア社会専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0187"
      },
      {
        "faculty": "産業社会学部",
        "dept": "スポーツ社会専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0188"
      },
      {
        "faculty": "産業社会学部",
        "dept": "人間福祉専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0189"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0190"
      },
      {
        "faculty": "文学部",
        "dept": "人間研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0191"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0192"
      },
      {
        "faculty": "文学部",
        "dept": "日本史研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0193"
      },
      {
        "faculty": "文学部",
        "dept": "東アジア研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0194"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0195"
      },
      {
        "faculty": "文学部",
        "dept": "地域研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0196"
      },
      {
        "faculty": "文学部",
        "dept": "国際コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0197"
      },
      {
        "faculty": "文学部",
        "dept": "言語コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0198"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0199"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0200"
      },
      {
        "faculty": "政策科学学部",
        "dept": "政策科学专攻",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0201"
      },
      {
        "faculty": "総合心理学部",
        "dept": "総合心理学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0202"
      },
      {
        "faculty": "映像学部",
        "dept": "映像学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0203"
      },
      {
        "faculty": "経済学部",
        "dept": "国際専攻",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0204"
      },
      {
        "faculty": "経済学部",
        "dept": "経済专攻",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0205"
      },
      {
        "faculty": "スポーツ健康科学学部",
        "dept": "スポーツ健康科学学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0206"
      },
      {
        "faculty": "食マネジメント学部",
        "dept": "食マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21",
        "taskId": "admission-2026-文科-0207"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0016",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-09-26",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-09-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部（前期）",
        "dept": "法律学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10",
        "taskId": "admission-2026-文科-0208"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "政治経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10",
        "taskId": "admission-2026-文科-0209"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "新聞学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10",
        "taskId": "admission-2026-文科-0210"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "経営法学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10",
        "taskId": "admission-2026-文科-0211"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "公共政策学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10",
        "taskId": "admission-2026-文科-0212"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_後期_0017",
    "university": "日本大学（後期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-27",
    "applicationEndOnline": "2026-01-30",
    "applicationStartDoc": "2025-09-27",
    "applicationEndDoc": "2026-01-30",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部（後期）",
        "dept": "法律学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12",
        "taskId": "admission-2026-文科-0213"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "政治経済学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12",
        "taskId": "admission-2026-文科-0214"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "新聞学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12",
        "taskId": "admission-2026-文科-0215"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "経営法学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12",
        "taskId": "admission-2026-文科-0216"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "公共政策学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12",
        "taskId": "admission-2026-文科-0217"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0018",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-10-14",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-10-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文理学部（前期）",
        "dept": "哲学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0218"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "史学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0219"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "国文学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0220"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "中国语中国文化学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0221"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "英文学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0222"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "ドイツ文学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0223"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "社会学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0224"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "社会福祉学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0225"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "教育学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0226"
      },
      {
        "faculty": "文理学部",
        "dept": "体育学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0227"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "心理学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0228"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_後期_0019",
    "university": "日本大学（後期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-15",
    "applicationEndOnline": "2026-01-14",
    "applicationStartDoc": "2025-10-15",
    "applicationEndDoc": "2026-01-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文理学部（後期）",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0229"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0230"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "国文学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0231"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "中国语中国文化学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0232"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0233"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "ドイツ文学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0234"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0235"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0236"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "教育学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0237"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "体育学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0238"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-0239"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0020",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-09-05",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-09-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-0240"
      },
      {
        "faculty": "経済学部",
        "dept": "産業経営学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-0241"
      },
      {
        "faculty": "経済学部",
        "dept": "金融公共経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-0242"
      },
      {
        "faculty": "経済学部（无校内考）",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-0243"
      },
      {
        "faculty": "経済学部（无校内考）",
        "dept": "産業経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-0244"
      },
      {
        "faculty": "経済学部（无校内考）",
        "dept": "金融公共経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-0245"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0021",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部（前期）",
        "dept": "商業学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-15",
        "taskId": "admission-2026-文科-0246"
      },
      {
        "faculty": "商学部（前期）",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-15",
        "taskId": "admission-2026-文科-0247"
      },
      {
        "faculty": "商学部（前期）",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-15",
        "taskId": "admission-2026-文科-0248"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_後期_0022",
    "university": "日本大学（後期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-08",
    "applicationEndOnline": "2026-01-19",
    "applicationStartDoc": "2025-11-08",
    "applicationEndDoc": "2026-01-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部（後期）",
        "dept": "商業学科",
        "examDate": "",
        "interviewDate": "2026-02-16",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-0249"
      },
      {
        "faculty": "商学部（後期）",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-16",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-0250"
      },
      {
        "faculty": "商学部（後期）",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2026-02-16",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-0251"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0023",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-10-20",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-10-20",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際関係学部（前期）",
        "dept": "国際総合政策学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0252"
      },
      {
        "faculty": "国際関係学部（前期）",
        "dept": "国际教养学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0253"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_後期_0024",
    "university": "日本大学（後期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-21",
    "applicationEndOnline": "2026-01-16",
    "applicationStartDoc": "2025-10-21",
    "applicationEndDoc": "2026-01-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際関係学部（後期）",
        "dept": "国際総合政策学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0254"
      },
      {
        "faculty": "国際関係学部（後期）",
        "dept": "国際教養学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0255"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0025",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-09-24",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "スポーツ科学部",
        "dept": "競技スポーツ学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0256"
      }
    ]
  },
{
    "id": "2026_文科_日本大学_前期_0026",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-08-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "生物資源科学部",
        "dept": "食品ビジネス学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-21",
        "taskId": "admission-2026-文科-0257"
      },
      {
        "faculty": "生物資源科学部",
        "dept": "国際共生学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-21",
        "taskId": "admission-2026-文科-0258"
      }
    ]
  },
{
    "id": "2026_文科_京都产业大学_前期_0027",
    "university": "京都产业大学（前期）",
    "universityBase": "京都产业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-08",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0259"
      },
      {
        "faculty": "经营学部",
        "dept": "マネジメント学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0260"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0261"
      },
      {
        "faculty": "法学部",
        "dept": "法政策学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0262"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0263"
      },
      {
        "faculty": "外国語学部",
        "dept": "ヨーロッパ 言語学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0264"
      },
      {
        "faculty": "外国語学部",
        "dept": "アジア言语学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0265"
      },
      {
        "faculty": "現代社会学部",
        "dept": "現代社会学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0266"
      },
      {
        "faculty": "現代社会学部",
        "dept": "健康スポーツ社会学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0267"
      },
      {
        "faculty": "国際关系学部",
        "dept": "国際关系学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0268"
      },
      {
        "faculty": "文化学部",
        "dept": "京都文化学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0269"
      },
      {
        "faculty": "文化学部",
        "dept": "文化構想学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0270"
      },
      {
        "faculty": "文化学部",
        "dept": "文化観光学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0271"
      }
    ]
  },
{
    "id": "2026_文科_京都产业大学_后期_0028",
    "university": "京都产业大学（后期）",
    "universityBase": "京都产业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-05",
    "applicationEndOnline": "2025-12-15",
    "applicationStartDoc": "2025-12-05",
    "applicationEndDoc": "2025-12-15",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0272"
      },
      {
        "faculty": "经营学部",
        "dept": "マネジメント学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0273"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0274"
      },
      {
        "faculty": "法学部",
        "dept": "法政策学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0275"
      },
      {
        "faculty": "外国語学部",
        "dept": "英语学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0276"
      },
      {
        "faculty": "外国語学部",
        "dept": "ヨーロッパ 言語学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0277"
      },
      {
        "faculty": "外国語学部",
        "dept": "アジア言語学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0278"
      },
      {
        "faculty": "現代社会学部",
        "dept": "現代社会学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0279"
      },
      {
        "faculty": "現代社会学部",
        "dept": "健康スポーツ社会学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0280"
      },
      {
        "faculty": "国際关系学部",
        "dept": "国際关系学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0281"
      },
      {
        "faculty": "文化学部",
        "dept": "京都文化学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0282"
      },
      {
        "faculty": "文化学部",
        "dept": "文化構想学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0283"
      },
      {
        "faculty": "文化学部",
        "dept": "文化観光学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0284"
      }
    ]
  },
{
    "id": "2026_文科_甲南大学_前期_0029",
    "university": "甲南大学（前期）",
    "universityBase": "甲南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-12",
    "applicationEndOnline": "2025-09-18",
    "applicationStartDoc": "2025-09-12",
    "applicationEndDoc": "2025-09-18",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0285"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0286"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0287"
      },
      {
        "faculty": "文学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0288"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0289"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0290"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0291"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0292"
      },
      {
        "faculty": "マネジメント創造学部",
        "dept": "マネジメント創造学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0293"
      }
    ]
  },
{
    "id": "2026_文科_甲南大学_后期_0030",
    "university": "甲南大学（后期）",
    "universityBase": "甲南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-18",
    "applicationEndOnline": "2026-01-07",
    "applicationStartDoc": "2025-12-18",
    "applicationEndDoc": "2026-01-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0294"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0295"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0296"
      },
      {
        "faculty": "マネジメント創造学部",
        "dept": "マネジメント創造学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0297"
      }
    ]
  },
{
    "id": "2026_文科_青山学院大学_0031",
    "university": "青山学院大学",
    "universityBase": "青山学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0298"
      }
    ]
  },
{
    "id": "2026_文科_青山学院大学_0032",
    "university": "青山学院大学",
    "universityBase": "青山学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-08-29",
    "applicationEndOnline": "2025-09-12",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "フランス文学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0299"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0300"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0301"
      },
      {
        "faculty": "文学部",
        "dept": "比較芸術学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0302"
      },
      {
        "faculty": "教育人間科学部",
        "dept": "教育学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0303"
      },
      {
        "faculty": "教育人間科学部",
        "dept": "心理学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0304"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0305"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済デザイン学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0306"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0307"
      },
      {
        "faculty": "法学部",
        "dept": "ヒューマンライン学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0308"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-10-25",
        "interviewDate": "",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0309"
      },
      {
        "faculty": "経営学部",
        "dept": "マーケティング学科",
        "examDate": "2025-10-25",
        "interviewDate": "",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0310"
      },
      {
        "faculty": "国際政治経済学部",
        "dept": "国際政治学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0311"
      },
      {
        "faculty": "国際政治経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0312"
      },
      {
        "faculty": "国際政治経済学部",
        "dept": "国際コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0313"
      },
      {
        "faculty": "総合文化政策学部",
        "dept": "総合文化政策学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0314"
      },
      {
        "faculty": "社会情報学部",
        "dept": "社会情報学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17",
        "taskId": "admission-2026-文科-0315"
      }
    ]
  },
{
    "id": "2026_文科_法政大学_前期_0033",
    "university": "法政大学（前期）",
    "universityBase": "法政大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-09-09",
    "applicationEndOnline": "2025-09-19",
    "applicationStartDoc": "2025-09-09",
    "applicationEndDoc": "2025-09-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0316"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0317"
      },
      {
        "faculty": "法学部",
        "dept": "国際政治学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0318"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0319"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0320"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0321"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0322"
      },
      {
        "faculty": "文学部",
        "dept": "地理学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0323"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0324"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0325"
      },
      {
        "faculty": "経営学部",
        "dept": "経営戦略学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0326"
      },
      {
        "faculty": "経営学部",
        "dept": "市場経営学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0327"
      },
      {
        "faculty": "国際文化学部",
        "dept": "国際文化学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0328"
      },
      {
        "faculty": "人間環境学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0329"
      },
      {
        "faculty": "キャリアデザイン学部",
        "dept": "キャリアデザイン学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0330"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0331"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0332"
      },
      {
        "faculty": "経済学部",
        "dept": "現代ビジネス学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0333"
      },
      {
        "faculty": "社会学部",
        "dept": "社会政策科学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0334"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0335"
      },
      {
        "faculty": "社会学部",
        "dept": "メディア社会学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0336"
      },
      {
        "faculty": "現代福祉学部",
        "dept": "福祉コミュニティ学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0337"
      },
      {
        "faculty": "現代福祉学部",
        "dept": "臨床心理学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0338"
      },
      {
        "faculty": "スポーツ健康学部",
        "dept": "スポーツ健康学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0339"
      }
    ]
  },
{
    "id": "2026_文科_法政大学_后期_0034",
    "university": "法政大学（后期）",
    "universityBase": "法政大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-04",
    "applicationEndOnline": "2025-11-14",
    "applicationStartDoc": "2025-11-04",
    "applicationEndDoc": "2025-11-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0340"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0341"
      },
      {
        "faculty": "法学部",
        "dept": "国際政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0342"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0343"
      },
      {
        "faculty": "経営学部",
        "dept": "経営戦略学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0344"
      },
      {
        "faculty": "経営学部",
        "dept": "市場経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0345"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0346"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0347"
      },
      {
        "faculty": "経済学部",
        "dept": "現代ビジネス学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0348"
      },
      {
        "faculty": "社会学部",
        "dept": "社会政策科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0349"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0350"
      },
      {
        "faculty": "社会学部",
        "dept": "メディア社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0351"
      },
      {
        "faculty": "人間環境学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0352"
      },
      {
        "faculty": "キャリアデザイン学部",
        "dept": "キャリアデザイン学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0353"
      }
    ]
  },
{
    "id": "2026_文科_神奈川大学_0035",
    "university": "神奈川大学",
    "universityBase": "神奈川大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-26",
    "applicationEndOnline": "2025-12-04",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0354"
      },
      {
        "faculty": "法学部",
        "dept": "自治行政学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0355"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科（現代経済専攻）",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0356"
      },
      {
        "faculty": "経済学部",
        "dept": "現代ビジネス学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0357"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0358"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語英文学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0359"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0360"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0361"
      },
      {
        "faculty": "国際日本学部",
        "dept": "国際文化交流学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0362"
      },
      {
        "faculty": "国際日本学部",
        "dept": "日本文化学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0363"
      },
      {
        "faculty": "国際日本学部",
        "dept": "歴史民俗学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0364"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30",
        "taskId": "admission-2026-文科-0365"
      }
    ]
  },
{
    "id": "2026_文科_东京都市大学_0036",
    "university": "东京都市大学",
    "universityBase": "东京都市大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-07",
    "applicationEndOnline": "2025-10-14",
    "applicationStartDoc": "2025-10-07",
    "applicationEndDoc": "2025-10-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "環境学部",
        "dept": "環境創生学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0366"
      },
      {
        "faculty": "環境学部",
        "dept": "環境経営システム学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0367"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "社会メディア学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0368"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "情報システム学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0369"
      },
      {
        "faculty": "デザイン・データ科学部",
        "dept": "デザイン・データ科学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0370"
      },
      {
        "faculty": "都市生活学部",
        "dept": "都市生活学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-0371"
      }
    ]
  },
{
    "id": "2026_文科_庆应义塾大学_0037",
    "university": "庆应义塾大学",
    "universityBase": "庆应义塾大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-15",
    "applicationEndOnline": "2025-10-29",
    "applicationStartDoc": "2025-10-15",
    "applicationEndDoc": "2025-10-30",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0372"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0373"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0374"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0375"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0376"
      },
      {
        "faculty": "総合政策学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-21",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0377"
      },
      {
        "faculty": "環境情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-21",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0378"
      }
    ]
  },
{
    "id": "2026_文科_近畿大学_前期_0038",
    "university": "近畿大学（前期）",
    "universityBase": "近畿大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-08-25",
    "applicationEndOnline": "2025-08-28",
    "applicationStartDoc": "2025-08-25",
    "applicationEndDoc": "2025-08-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0379"
      },
      {
        "faculty": "法学部",
        "dept": "政策法学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0380"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0381"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0382"
      },
      {
        "faculty": "経済学部",
        "dept": "総合経済政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0383"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科日本文学专攻",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0384"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科英语英美文学专攻",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0385"
      },
      {
        "faculty": "文芸学部",
        "dept": "芸術学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0386"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化デザイン学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0387"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化・歴史学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0388"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0389"
      },
      {
        "faculty": "経営学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0390"
      },
      {
        "faculty": "経営学部",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0391"
      },
      {
        "faculty": "経営学部",
        "dept": "キャリア・マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0392"
      },
      {
        "faculty": "総合社会学部",
        "dept": "総合社会",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0393"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0394"
      },
      {
        "faculty": "産業理工学部",
        "dept": "経営ビジネス学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07",
        "taskId": "admission-2026-文科-0395"
      }
    ]
  },
{
    "id": "2026_文科_近畿大学_后期_0039",
    "university": "近畿大学（后期）",
    "universityBase": "近畿大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-08",
    "applicationEndOnline": "2026-01-15",
    "applicationStartDoc": "2026-01-08",
    "applicationEndDoc": "2026-01-15",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0396"
      },
      {
        "faculty": "法学部",
        "dept": "政策法学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0397"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0398"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0399"
      },
      {
        "faculty": "経済学部",
        "dept": "総合経済政策学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0400"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科日本文学专攻",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0401"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科英语英美文学专攻",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0402"
      },
      {
        "faculty": "文芸学部",
        "dept": "芸術学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0403"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化デザイン学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0404"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化・歴史学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0405"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0406"
      },
      {
        "faculty": "経営学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0407"
      },
      {
        "faculty": "経営学部",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0408"
      },
      {
        "faculty": "経営学部",
        "dept": "キャリア・マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0409"
      },
      {
        "faculty": "総合社会学部",
        "dept": "総合社会",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0410"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0411"
      },
      {
        "faculty": "産業理工学部",
        "dept": "経営ビジネス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-0412"
      }
    ]
  },
{
    "id": "2026_文科_中央大学_0040",
    "university": "中央大学",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-10-31",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-10-31",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0413"
      },
      {
        "faculty": "法学部",
        "dept": "国際企業関係法学科",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0414"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0415"
      }
    ]
  },
{
    "id": "2026_文科_中央大学_A方式_0041",
    "university": "中央大学（A方式）",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-13",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-13",
    "applicationEndDoc": "2025-11-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0416"
      },
      {
        "faculty": "経済学部",
        "dept": "経済情報システム学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0417"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0418"
      },
      {
        "faculty": "経済学部",
        "dept": "公共·環境経済学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0419"
      }
    ]
  },
{
    "id": "2026_文科_中央大学_A方式_0042",
    "university": "中央大学（A方式）",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-10-31",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-10-31",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0420"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0421"
      },
      {
        "faculty": "商学部",
        "dept": "国際マーケティング学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0422"
      },
      {
        "faculty": "商学部",
        "dept": "金融学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0423"
      },
      {
        "faculty": "国際経営学部",
        "dept": "国際経営学科",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0443"
      }
    ]
  },
{
    "id": "2026_文科_中央大学_B方式_0043",
    "university": "中央大学（B方式）",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-13",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-13",
    "applicationEndDoc": "2025-11-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0424"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0425"
      },
      {
        "faculty": "商学部",
        "dept": "国際マーケティング学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0426"
      },
      {
        "faculty": "商学部",
        "dept": "金融学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0427"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0444"
      },
      {
        "faculty": "経済学部",
        "dept": "経済情報システム学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0445"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0446"
      },
      {
        "faculty": "経済学部",
        "dept": "公共·環境経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0447"
      }
    ]
  },
{
    "id": "2026_文科_中央大学_0044",
    "university": "中央大学",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-13",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-13",
    "applicationEndDoc": "2025-11-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "国文学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0428"
      },
      {
        "faculty": "文学部",
        "dept": "英語文学文化専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0429"
      },
      {
        "faculty": "文学部",
        "dept": "ドイツ語文学文化専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0430"
      },
      {
        "faculty": "文学部",
        "dept": "フランス語文学文化専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0431"
      },
      {
        "faculty": "文学部",
        "dept": "日本史学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0432"
      },
      {
        "faculty": "文学部",
        "dept": "東洋史学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0433"
      },
      {
        "faculty": "文学部",
        "dept": "西洋史学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0434"
      },
      {
        "faculty": "文学部",
        "dept": "哲学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0435"
      },
      {
        "faculty": "文学部",
        "dept": "社会学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0436"
      },
      {
        "faculty": "文学部",
        "dept": "社会情報学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0437"
      },
      {
        "faculty": "文学部",
        "dept": "教育学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0438"
      },
      {
        "faculty": "文学部",
        "dept": "心理学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0439"
      },
      {
        "faculty": "文学部",
        "dept": "まなびのパスポートプログラム",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0440"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策科学科",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0441"
      },
      {
        "faculty": "総合政策学部",
        "dept": "国際政策文化学科",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27",
        "taskId": "admission-2026-文科-0442"
      }
    ]
  },
{
    "id": "2026_文科_学习院大学_0045",
    "university": "学习院大学",
    "universityBase": "学习院大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-07-28",
    "applicationEndOnline": "2025-08-06",
    "applicationStartDoc": "2025-08-04",
    "applicationEndDoc": "2025-08-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0448"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0449"
      }
    ]
  },
{
    "id": "2026_文科_学习院大学_0046",
    "university": "学习院大学",
    "universityBase": "学习院大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-08-08",
    "applicationEndOnline": "2025-08-20",
    "applicationStartDoc": "2025-08-18",
    "applicationEndDoc": "2025-08-20",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0450"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0451"
      },
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0452"
      }
    ]
  },
{
    "id": "2026_文科_东海大学_前期_0047",
    "university": "东海大学（前期）",
    "universityBase": "东海大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-09",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-11",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "文明学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0453"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0454"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科西洋史専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0455"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科考古学専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0456"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0457"
      },
      {
        "faculty": "文学部",
        "dept": "英語文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0458"
      },
      {
        "faculty": "文化社会学部",
        "dept": "アジア学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0459"
      },
      {
        "faculty": "文化社会学部",
        "dept": "ヨーロッパ・アメリカ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0460"
      },
      {
        "faculty": "文化社会学部",
        "dept": "北欧学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0461"
      },
      {
        "faculty": "文化社会学部",
        "dept": "文芸創作学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0462"
      },
      {
        "faculty": "文化社会学部",
        "dept": "広報メディア学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0463"
      },
      {
        "faculty": "文化社会学部",
        "dept": "心理・社会学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0464"
      },
      {
        "faculty": "教養学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0465"
      },
      {
        "faculty": "教養学部",
        "dept": "芸術学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0466"
      },
      {
        "faculty": "児童教育学部",
        "dept": "児童教育学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0467"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0468"
      },
      {
        "faculty": "体育学部",
        "dept": "競技スポーツ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0469"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0470"
      },
      {
        "faculty": "体育学部",
        "dept": "生涯スポーツ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0471"
      },
      {
        "faculty": "体育学部",
        "dept": "スポーツ・レジャーマネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0472"
      },
      {
        "faculty": "健康学部",
        "dept": "健康マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0473"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0474"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0475"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0476"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0477"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0478"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0479"
      },
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0480"
      },
      {
        "faculty": "文理融合学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0481"
      },
      {
        "faculty": "文理融合学部",
        "dept": "地域社会学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0482"
      },
      {
        "faculty": "国際文化学部",
        "dept": "地域創造学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0483"
      },
      {
        "faculty": "国際文化学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15",
        "taskId": "admission-2026-文科-0484"
      }
    ]
  },
{
    "id": "2026_文科_武藏野大学_1期_0048",
    "university": "武藏野大学（1期）",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-08-27",
    "applicationEndOnline": "2025-09-05",
    "applicationStartDoc": "2025-08-27",
    "applicationEndDoc": "2025-09-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "グローバル学部",
        "dept": "グローバルコミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0485"
      },
      {
        "faculty": "グローバル学部",
        "dept": "日本語コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0486"
      },
      {
        "faculty": "グローバル学部",
        "dept": "グローバルビジネス学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0487"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0488"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0489"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0490"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0491"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0492"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ガバナンス学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0493"
      },
      {
        "faculty": "アントレプレナーシップ学部",
        "dept": "アントレプレナーシップ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0494"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0495"
      },
      {
        "faculty": "人間科学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0496"
      },
      {
        "faculty": "ウェルビーイング学部",
        "dept": "ウェルビーイング学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-0497"
      }
    ]
  },
{
    "id": "2026_文科_武藏野大学_3期_0049",
    "university": "武藏野大学（3期）",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-14",
    "applicationEndOnline": "2026-01-23",
    "applicationStartDoc": "2026-01-14",
    "applicationEndDoc": "2026-01-23",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "グローバル学部",
        "dept": "グローバルコミュニケイション学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0498"
      },
      {
        "faculty": "グローバル学部",
        "dept": "日本語コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0499"
      },
      {
        "faculty": "グローバル学部",
        "dept": "グローバルビジネス学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0500"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0501"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0502"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0503"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0504"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0505"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ガバナンス学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0506"
      },
      {
        "faculty": "アントレプレナーシップ学部",
        "dept": "アントレプレナーシップ学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0507"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0508"
      },
      {
        "faculty": "人間科学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0509"
      },
      {
        "faculty": "ウェルビーイング学部",
        "dept": "ウェルビーイング学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-0510"
      }
    ]
  },
{
    "id": "2026_文科_武藏野大学_2期_0050",
    "university": "武藏野大学（2期）",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-14",
    "applicationEndOnline": "2025-10-23",
    "applicationStartDoc": "2025-10-14",
    "applicationEndDoc": "2025-10-23",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "グローバル学部",
        "dept": "グローバルコミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-11-23",
        "taskId": "admission-2026-文科-0511"
      },
      {
        "faculty": "グローバル学部",
        "dept": "日本語コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-11-23",
        "taskId": "admission-2026-文科-0512"
      },
      {
        "faculty": "グローバル学部",
        "dept": "グローバルビジネス学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-11-23",
        "taskId": "admission-2026-文科-0513"
      }
    ]
  },
{
    "id": "2026_文科_东海大学_后期_0051",
    "university": "东海大学（后期）",
    "universityBase": "东海大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-06",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "文明学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0514"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史専攻",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0515"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科西洋史専攻",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0516"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科考古学専攻",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0517"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0518"
      },
      {
        "faculty": "文学部",
        "dept": "英語文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0519"
      },
      {
        "faculty": "文化社会学部",
        "dept": "アジア学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0520"
      },
      {
        "faculty": "文化社会学部",
        "dept": "ヨーロッパ・アメリカ学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0521"
      },
      {
        "faculty": "文化社会学部",
        "dept": "北欧学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0522"
      },
      {
        "faculty": "文化社会学部",
        "dept": "文芸創作学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0523"
      },
      {
        "faculty": "文化社会学部",
        "dept": "広報メディア学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0524"
      },
      {
        "faculty": "文化社会学部",
        "dept": "心理・社会学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0525"
      },
      {
        "faculty": "教養学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0526"
      },
      {
        "faculty": "教養学部",
        "dept": "芸術学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0527"
      },
      {
        "faculty": "児童教育学部",
        "dept": "児童教育学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0528"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0529"
      },
      {
        "faculty": "体育学部",
        "dept": "競技スポーツ学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0530"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0531"
      },
      {
        "faculty": "体育学部",
        "dept": "生涯スポーツ学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0532"
      },
      {
        "faculty": "体育学部",
        "dept": "スポーツ・レジャーマネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0533"
      },
      {
        "faculty": "健康学部",
        "dept": "健康マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0534"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0535"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0536"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0537"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0538"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0539"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0540"
      },
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0541"
      },
      {
        "faculty": "文理融合学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0542"
      },
      {
        "faculty": "文理融合学部",
        "dept": "地域社会学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0543"
      },
      {
        "faculty": "国際文化学部",
        "dept": "地域創造学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0544"
      },
      {
        "faculty": "国際文化学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09",
        "taskId": "admission-2026-文科-0545"
      }
    ]
  },
{
    "id": "2026_文科_筑波大学_前期_0052",
    "university": "筑波大学（前期）",
    "universityBase": "筑波大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-12",
    "applicationEndOnline": "2025-10-02",
    "applicationStartDoc": "2025-10-03",
    "applicationEndDoc": "2025-10-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文・文化学群",
        "dept": "人文学類",
        "examDate": "2025-10-27",
        "interviewDate": "2025-10-27",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0546"
      },
      {
        "faculty": "人文・文化学群",
        "dept": "比較文化学類",
        "examDate": "2025-10-27",
        "interviewDate": "2025-10-27",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0547"
      },
      {
        "faculty": "生命環境学群",
        "dept": "生物資源学類",
        "examDate": "2025-10-27",
        "interviewDate": "2025-10-27",
        "resultDate": "2025-10-31",
        "taskId": "admission-2026-文科-0548"
      }
    ]
  },
{
    "id": "2026_文科_筑波大学_后期_0053",
    "university": "筑波大学（后期）",
    "universityBase": "筑波大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-14",
    "applicationEndDoc": "2026-01-20",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人間学群",
        "dept": "教育学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-0549"
      },
      {
        "faculty": "人間学群",
        "dept": "心理学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-0550"
      },
      {
        "faculty": "人間学群",
        "dept": "障害科学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-0551"
      }
    ]
  },
{
    "id": "2026_文科_国士馆大学_前期_0054",
    "university": "国士馆大学（前期）",
    "universityBase": "国士馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-20",
    "applicationEndOnline": "2025-09-28",
    "applicationStartDoc": "2025-09-20",
    "applicationEndDoc": "2025-09-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政経学部",
        "dept": "政治行政学科",
        "examDate": "2025-11-21",
        "interviewDate": "2025-11-21",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0552"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-11-21",
        "interviewDate": "2025-11-21",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0553"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0554"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0555"
      },
      {
        "faculty": "体育学部",
        "dept": "こどもスポーツ教育学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0556"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0557"
      },
      {
        "faculty": "法学部",
        "dept": "現代ビジネス法学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0558"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科中等教育課程（教育学コース）",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0559"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科初等教育課程（初等教育コース）",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0560"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科考古日本史学コース",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0561"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科地理環境コース",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0562"
      },
      {
        "faculty": "文学部",
        "dept": "文学科日本文学文化コース",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0563"
      },
      {
        "faculty": "21世紀アジア学部",
        "dept": "21世紀アジア学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0564"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-11-21",
        "interviewDate": "2025-11-21",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0565"
      }
    ]
  },
{
    "id": "2026_文科_国士馆大学_后期_0055",
    "university": "国士馆大学（后期）",
    "universityBase": "国士馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-02",
    "applicationEndOnline": "2025-12-09",
    "applicationStartDoc": "2025-12-02",
    "applicationEndDoc": "2025-12-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政経学部",
        "dept": "政治行政学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0566"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0567"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0568"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0569"
      },
      {
        "faculty": "体育学部",
        "dept": "こどもスポーツ教育学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0570"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-02",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-0571"
      },
      {
        "faculty": "法学部",
        "dept": "現代ビジネス法学科",
        "examDate": "2026-02-02",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-0572"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科中等教育課程（教育学コース）",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0573"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科初等教育課程（初等教育コース）",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0574"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科考古日本史学コース",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0575"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科地理環境コース",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0576"
      },
      {
        "faculty": "文学部",
        "dept": "文学科日本文学文化コース",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0577"
      },
      {
        "faculty": "21世紀アジア学部",
        "dept": "21世紀アジア学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0578"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0579"
      }
    ]
  },
{
    "id": "2026_文科_驹泽大学_0056",
    "university": "驹泽大学",
    "universityBase": "驹泽大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-06",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-11-17",
    "applicationEndDoc": "2025-11-27",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "仏教学部",
        "dept": "",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0580"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0581"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0582"
      },
      {
        "faculty": "文学部",
        "dept": "地理学科 地域文化研究専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0583"
      },
      {
        "faculty": "文学部",
        "dept": "地理学科 地域環境研究専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0584"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科 日本史学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0585"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科 外国史学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0586"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科 考古学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0587"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科 社会学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0588"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科 社会福祉学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0589"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0590"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0591"
      },
      {
        "faculty": "経済学部",
        "dept": "商学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0592"
      },
      {
        "faculty": "経済学部",
        "dept": "現代応用経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0593"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0594"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0595"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0596"
      },
      {
        "faculty": "経営学部",
        "dept": "市場戦略学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0597"
      },
      {
        "faculty": "グローバル・メディア・スタディーズ学部",
        "dept": "グローバル・メディア学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-0598"
      }
    ]
  },
{
    "id": "2026_文科_东京国际大学_0057",
    "university": "东京国际大学",
    "universityBase": "东京国际大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-23",
    "applicationEndOnline": "2025-10-30",
    "applicationStartDoc": "2025-10-23",
    "applicationEndDoc": "2025-10-30",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "マーケティング学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0599"
      },
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0600"
      },
      {
        "faculty": "商学部",
        "dept": "データサイエンス コース／グローバル データサイエンス コース",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0601"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科 現代経済専攻",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0602"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科 ビジネスエコノ ミクス専攻",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0603"
      },
      {
        "faculty": "言語コミ ュニケー ション",
        "dept": "英語コミュニ ケーション学科",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0604"
      },
      {
        "faculty": "言語コミ ュニケー ション",
        "dept": "グローバルビジネス コース",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0605"
      },
      {
        "faculty": "国際関係",
        "dept": "国際関係学科",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0606"
      },
      {
        "faculty": "国際関係",
        "dept": "国際メディア学科",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0607"
      },
      {
        "faculty": "人間社会",
        "dept": "福祉心理学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0608"
      },
      {
        "faculty": "人間社会",
        "dept": "人間スポーツ学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0609"
      },
      {
        "faculty": "人間社会",
        "dept": "スポーツ科学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0610"
      }
    ]
  },
{
    "id": "2026_文科_目白大学_后期_0058",
    "university": "目白大学（后期）",
    "universityBase": "目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-09",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "心理学部",
        "dept": "心理カウンセリング学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0611"
      },
      {
        "faculty": "人間学部",
        "dept": "児童教育学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0612"
      },
      {
        "faculty": "社会学部",
        "dept": "社会情報学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0614"
      }
    ]
  },
{
    "id": "2026_文科_目白大学_前期_0059",
    "university": "目白大学（前期）",
    "universityBase": "目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-20",
    "applicationEndOnline": "2025-10-24",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-10-24",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語・日本語教育学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0613"
      }
    ]
  },
{
    "id": "2026_文科_目白大学_后期_目白大学_后期_0060",
    "university": "目白大学（后期）目白大学（后期）",
    "universityBase": "目白大学目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-09",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "地域社会学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0615"
      },
      {
        "faculty": "メディア学部",
        "dept": "メディア学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0616"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0617"
      },
      {
        "faculty": "外国語学部",
        "dept": "韓国語学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0618"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語・日本語教育学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0619"
      }
    ]
  },
{
    "id": "2026_文科_东洋大学_前期_0061",
    "university": "东洋大学（前期）",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-03",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-03",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "哲学",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0620"
      },
      {
        "faculty": "文学部",
        "dept": "東洋思想文化",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0621"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0622"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0623"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0624"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科（人間発達）",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0625"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化コミュニケーション",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0626"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0627"
      },
      {
        "faculty": "経済学部",
        "dept": "総合政策学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0628"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0629"
      },
      {
        "faculty": "法学部",
        "dept": "企業法学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0630"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0631"
      },
      {
        "faculty": "社会学部",
        "dept": "国際社会学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0632"
      },
      {
        "faculty": "社会学部",
        "dept": "メディアコミュニケーション",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0633"
      },
      {
        "faculty": "社会学部",
        "dept": "社会心理",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0634"
      },
      {
        "faculty": "国際学部",
        "dept": "国際地域",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0635"
      },
      {
        "faculty": "国際観光学部",
        "dept": "国際観光",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0636"
      },
      {
        "faculty": "福祉社会デザイン学部",
        "dept": "社会福祉",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0637"
      }
    ]
  },
{
    "id": "2026_文科_东洋大学_10月11月实施_0062",
    "university": "东洋大学（10月11月实施）",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-03",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-03",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0638"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0639"
      },
      {
        "faculty": "経営学部",
        "dept": "マーケティング",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0640"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ファイナンス",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0641"
      }
    ]
  },
{
    "id": "2026_文科_东洋大学_后期_0063",
    "university": "东洋大学（后期）",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-24",
    "applicationEndOnline": "2025-10-28",
    "applicationStartDoc": "2025-10-24",
    "applicationEndDoc": "2025-10-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "哲学",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0642"
      },
      {
        "faculty": "文学部",
        "dept": "東洋思想文化",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0643"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0644"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0645"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0646"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科（人間発達）",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0647"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化コミュニケーション",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0648"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0649"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ファイナス",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0650"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0651"
      },
      {
        "faculty": "法学部",
        "dept": "企業法学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0652"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0653"
      },
      {
        "faculty": "社会学部",
        "dept": "国際社会学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0654"
      },
      {
        "faculty": "社会学部",
        "dept": "メディアコミュニケーション",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0655"
      },
      {
        "faculty": "社会学部",
        "dept": "社会心理",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0656"
      },
      {
        "faculty": "国際学部",
        "dept": "国際地域",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0657"
      },
      {
        "faculty": "国際観光学部",
        "dept": "国際観光",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0658"
      },
      {
        "faculty": "福祉社会デザイン学部",
        "dept": "社会福祉",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-0659"
      }
    ]
  },
{
    "id": "2026_文科_明治学院大学_A私费_0064",
    "university": "明治学院大学（A私费）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-18",
    "applicationEndOnline": "2025-09-26",
    "applicationStartDoc": "2025-09-19",
    "applicationEndDoc": "2025-09-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "芸術学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0660"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0661"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0662"
      }
    ]
  },
{
    "id": "2026_文科_明治学院大学_A私费_0065",
    "university": "明治学院大学（A私费）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-06",
    "applicationEndOnline": "2025-10-22",
    "applicationStartDoc": "2025-10-15",
    "applicationEndDoc": "2025-10-22",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0663"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0664"
      },
      {
        "faculty": "社会学部",
        "dept": "社会福祉学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0665"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0666"
      },
      {
        "faculty": "法学部",
        "dept": "消費情報環境法学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0667"
      },
      {
        "faculty": "法学部",
        "dept": "グローバル法学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0668"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0669"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0671"
      }
    ]
  },
{
    "id": "2026_文科_明治学院大学_A私费_0066",
    "university": "明治学院大学（A私费）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-23",
    "applicationEndOnline": "2025-10-29",
    "applicationStartDoc": "2025-09-19",
    "applicationEndDoc": "2025-09-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14",
        "taskId": "admission-2026-文科-0670"
      }
    ]
  },
{
    "id": "2026_文科_明治学院大学_B私费4月入学_0067",
    "university": "明治学院大学（B私费4月入学）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-09-15",
    "applicationEndDoc": "2025-09-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-0672"
      }
    ]
  },
{
    "id": "2026_文科_明治学院大学_B私费9月入学_0068",
    "university": "明治学院大学（B私费9月入学）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-03-09",
    "applicationEndDoc": "2026-03-18",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-04-11",
        "resultDate": "2026-04-21",
        "taskId": "admission-2026-文科-0673"
      }
    ]
  },
{
    "id": "2026_文科_东京工科大学_0069",
    "university": "东京工科大学",
    "universityBase": "东京工科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-09-29",
    "applicationEndDoc": "2025-10-03",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "メディア学部",
        "dept": "メディア学科",
        "examDate": "",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-08",
        "taskId": "admission-2026-文科-0674"
      },
      {
        "faculty": "デザイン学部",
        "dept": "デザイン学科",
        "examDate": "",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-08",
        "taskId": "admission-2026-文科-0675"
      }
    ]
  },
{
    "id": "2026_文科_琦玉工业大学_0070",
    "university": "琦玉工业大学",
    "universityBase": "琦玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-11-05",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人間社会学部",
        "dept": "IT経営専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0676"
      },
      {
        "faculty": "人間社会学部",
        "dept": "メディアデザイン専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0677"
      },
      {
        "faculty": "人間社会学部",
        "dept": "ビジネス心理専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0678"
      },
      {
        "faculty": "人間社会学部",
        "dept": "臨床心理専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0679"
      }
    ]
  },
{
    "id": "2026_文科_大东文化大学_前期_0071",
    "university": "大东文化大学（前期）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0680"
      },
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0681"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0682"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0683"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0684"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科Ａ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0685"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科Ｂ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0686"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科Ａ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0687"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科Ｂ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0688"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0689"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0690"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0691"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0692"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0693"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0694"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際文化学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0695"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0696"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "スポーツ科学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0697"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "健康科学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0698"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0699"
      }
    ]
  },
{
    "id": "2026_文科_大东文化大学_后期_0072",
    "university": "大东文化大学（后期）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-16",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0700"
      },
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0701"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0702"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0703"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0704"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0705"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0706"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0707"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0708"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0709"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0710"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0711"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0712"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際文化学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0713"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0714"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "スポーツ科学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0715"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "健康科学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0716"
      }
    ]
  },
{
    "id": "2026_文科_大东文化大学_后期_0073",
    "university": "大东文化大学（后期）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-16",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-0717"
      }
    ]
  },
{
    "id": "2026_文科_大东文化大学_渡日前入试_0074",
    "university": "大东文化大学（渡日前入试）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0718"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0719"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0720"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0721"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0722"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0723"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0724"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0725"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0726"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際文化学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0727"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0728"
      }
    ]
  },
{
    "id": "2026_文科_大东文化大学_渡日前入试_0075",
    "university": "大东文化大学（渡日前入试）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2026-01-16",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03",
        "taskId": "admission-2026-文科-0729"
      }
    ]
  },
{
    "id": "2026_文科_帝京大学_1期A方式_0076",
    "university": "帝京大学（1期A方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-08",
    "applicationEndOnline": "2025-10-16",
    "applicationStartDoc": "2025-10-08",
    "applicationEndDoc": "2025-10-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0730"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0731"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0732"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0733"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0734"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0735"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0736"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0737"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0738"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0739"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0740"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0741"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0742"
      }
    ]
  },
{
    "id": "2026_文科_帝京大学_1期B方式_0077",
    "university": "帝京大学（1期B方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-08",
    "applicationEndOnline": "2025-10-16",
    "applicationStartDoc": "2025-10-08",
    "applicationEndDoc": "2025-10-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0743"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0744"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0745"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0746"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0747"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0748"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0749"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0750"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0751"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0752"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0753"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0754"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-0755"
      }
    ]
  },
{
    "id": "2026_文科_帝京大学_2期A方式_0078",
    "university": "帝京大学（2期A方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0756"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0757"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0758"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0759"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0760"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0761"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0762"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0763"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0764"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0765"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0766"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0767"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0768"
      }
    ]
  },
{
    "id": "2026_文科_帝京大学_2期B方式_0079",
    "university": "帝京大学（2期B方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0769"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0770"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0771"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0772"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0773"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0774"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0775"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0776"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0777"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0778"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0779"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0780"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0781"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_自己推荐第一回_0080",
    "university": "拓殖大学（自己推荐第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-16",
    "applicationStartDoc": "2025-09-10",
    "applicationEndDoc": "2025-09-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0782"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0783"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0784"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0785"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0786"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0787"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0788"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_自己推荐第二回_0081",
    "university": "拓殖大学（自己推荐第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-19",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0789"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0790"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0791"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0792"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0793"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0794"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0795"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_A方式第一回_0082",
    "university": "拓殖大学（A方式第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-16",
    "applicationStartDoc": "2025-09-10",
    "applicationEndDoc": "2025-09-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0796"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0797"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0798"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0799"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0800"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0801"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0802"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0803"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0804"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0805"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0806"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_A方式第二回_0083",
    "university": "拓殖大学（A方式第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-17",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-17",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0807"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0808"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0809"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0810"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0811"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0812"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0813"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0814"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0815"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0816"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0817"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_B方式第一回_0084",
    "university": "拓殖大学（B方式第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-16",
    "applicationStartDoc": "2025-09-10",
    "applicationEndDoc": "2025-09-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0818"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0819"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0820"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0821"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0822"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0823"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0824"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0825"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-0826"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_B方式第二回_0085",
    "university": "拓殖大学（B方式第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-17",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-17",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0827"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0828"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0829"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0830"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0831"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0832"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0833"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0834"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0835"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_C方式第一回_0086",
    "university": "拓殖大学（C方式第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-30",
    "applicationEndOnline": "2025-11-04",
    "applicationStartDoc": "2025-10-30",
    "applicationEndDoc": "2025-11-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-02",
        "taskId": "admission-2026-文科-0836"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-02",
        "taskId": "admission-2026-文科-0837"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-02",
        "taskId": "admission-2026-文科-0838"
      }
    ]
  },
{
    "id": "2026_文科_拓殖大学_C方式第二回_0087",
    "university": "拓殖大学（C方式第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-17",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-17",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0839"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0840"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0841"
      }
    ]
  },
{
    "id": "2026_文科_亚细亚大学_A方式_0088",
    "university": "亚细亚大学（A方式）",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-03",
    "applicationEndOnline": "2025-09-12",
    "applicationStartDoc": "2025-09-03",
    "applicationEndDoc": "2025-09-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25",
        "taskId": "admission-2026-文科-0842"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25",
        "taskId": "admission-2026-文科-0843"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25",
        "taskId": "admission-2026-文科-0844"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25",
        "taskId": "admission-2026-文科-0845"
      },
      {
        "faculty": "国際関係学部",
        "dept": "多文化コミュニケーション学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25",
        "taskId": "admission-2026-文科-0846"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25",
        "taskId": "admission-2026-文科-0847"
      }
    ]
  },
{
    "id": "2026_文科_亚细亚大学_B方式_0089",
    "university": "亚细亚大学（B方式）",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-05",
    "applicationEndOnline": "2025-11-12",
    "applicationStartDoc": "2025-11-05",
    "applicationEndDoc": "2025-11-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0848"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0849"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0850"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0851"
      },
      {
        "faculty": "国際関係学部",
        "dept": "多文化コミュニケーション学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0852"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0853"
      },
      {
        "faculty": "経営学部",
        "dept": "ホスピタリティ・マネジメント学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19",
        "taskId": "admission-2026-文科-0854"
      }
    ]
  },
{
    "id": "2026_文科_亚细亚大学_C方式_0090",
    "university": "亚细亚大学（C方式）",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-03",
    "applicationEndOnline": "2025-09-12",
    "applicationStartDoc": "2025-09-03",
    "applicationEndDoc": "2025-09-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0855"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0856"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0857"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0858"
      },
      {
        "faculty": "国際関係学部",
        "dept": "多文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0859"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27",
        "taskId": "admission-2026-文科-0860"
      }
    ]
  },
{
    "id": "2026_文科_龙谷大学_前期_0091",
    "university": "龙谷大学（前期）",
    "universityBase": "龙谷大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-26",
    "applicationEndOnline": "2025-10-03",
    "applicationStartDoc": "2025-09-26",
    "applicationEndDoc": "2025-10-03",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "真宗学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0861"
      },
      {
        "faculty": "文学部",
        "dept": "仏教学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0862"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科哲学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0863"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科教育学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0864"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0865"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科東洋史学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0866"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科仏教史学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0867"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科文化遺産学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0868"
      },
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0869"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0870"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0871"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0872"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0873"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0874"
      },
      {
        "faculty": "経営学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0875"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0876"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0877"
      },
      {
        "faculty": "国際学部",
        "dept": "国際文化学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0878"
      },
      {
        "faculty": "国際学部",
        "dept": "グローバルスタディーズ学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0879"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代社会領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0880"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科文化・メディア領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0881"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科健康・スポーツ社会領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0882"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代福祉領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0883"
      },
      {
        "faculty": "農学部",
        "dept": "食料農業システム学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15",
        "taskId": "admission-2026-文科-0884"
      }
    ]
  },
{
    "id": "2026_文科_龙谷大学_后期_0092",
    "university": "龙谷大学（后期）",
    "universityBase": "龙谷大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-08",
    "applicationEndOnline": "2025-12-12",
    "applicationStartDoc": "2025-12-08",
    "applicationEndDoc": "2025-12-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "農学部",
        "dept": "食料農業システム学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0885"
      },
      {
        "faculty": "文学部",
        "dept": "真宗学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0886"
      },
      {
        "faculty": "文学部",
        "dept": "仏教学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0887"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科哲学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0888"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科教育学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0889"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0890"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科東洋史学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0891"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科仏教史学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0892"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科文化遺産学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0893"
      },
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0894"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0895"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0896"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0897"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0898"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代社会領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0899"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科文化・メディア領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0900"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科健康・スポーツ社会領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0901"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代福祉領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-0902"
      }
    ]
  },
{
    "id": "2026_文科_明海大学A日程_0093",
    "university": "明海大学A日程",
    "universityBase": "明海大学A日程",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0903"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0904"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0905"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0906"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0907"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（観光）学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0908"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（経営情報）学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0909"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "部ホスピタリティ・ツーリズム学科グローバル・マネジメント専攻",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0924"
      }
    ]
  },
{
    "id": "2026_文科_明海大学A日程_渡日前_0094",
    "university": "明海大学A日程（渡日前）",
    "universityBase": "明海大学A日程",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0910"
      }
    ]
  },
{
    "id": "2026_文科_明海大学A日程_渡日前_0095",
    "university": "明海大学A日程（渡日前））",
    "universityBase": "明海大学A日程）",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0911"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0912"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0913"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0914"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（観光）学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0915"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（経営情報）学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13",
        "taskId": "admission-2026-文科-0916"
      }
    ]
  },
{
    "id": "2026_文科_明海大学B日程_0096",
    "university": "明海大学B日程",
    "universityBase": "明海大学B日程",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-31",
    "applicationEndOnline": "2026-02-09",
    "applicationStartDoc": "2026-01-31",
    "applicationEndDoc": "2026-02-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0917"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0918"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0919"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0920"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0921"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（観光）学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0922"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（経営情報）学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0923"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "部ホスピタリティ・ツーリズム学科グローバル・マネジメント専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-0925"
      }
    ]
  },
{
    "id": "2026_文科_二松学舍大学_0097",
    "university": "二松学舍大学",
    "universityBase": "二松学舍大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-17",
    "applicationEndOnline": "2025-11-28",
    "applicationStartDoc": "2025-11-17",
    "applicationEndDoc": "2025-11-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22",
        "taskId": "admission-2026-文科-0926"
      },
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22",
        "taskId": "admission-2026-文科-0927"
      },
      {
        "faculty": "文学部",
        "dept": "都市文化デザイン学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22",
        "taskId": "admission-2026-文科-0928"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22",
        "taskId": "admission-2026-文科-0929"
      },
      {
        "faculty": "国際政治経済学部（秋季試験）",
        "dept": "国際政治経済学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22",
        "taskId": "admission-2026-文科-0930"
      },
      {
        "faculty": "国際政治経済学部（秋季試験）",
        "dept": "国際経営学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22",
        "taskId": "admission-2026-文科-0931"
      }
    ]
  },
{
    "id": "2026_文科_二松学舍大学_0098",
    "university": "二松学舍大学",
    "universityBase": "二松学舍大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-02-06",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-02-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際政治経済学部（春季試験）",
        "dept": "国際政治経済学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-0932"
      },
      {
        "faculty": "国際政治経済学部（春季試験）",
        "dept": "国際経営学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-0933"
      }
    ]
  },
{
    "id": "2026_文科_骏河台大学_10月_0099",
    "university": "骏河台大学(10月)",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-16",
    "applicationEndOnline": "2025-09-25",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-09-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16",
        "taskId": "admission-2026-文科-0934"
      },
      {
        "faculty": "経済経営学部",
        "dept": "経済経営学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16",
        "taskId": "admission-2026-文科-0935"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "メディア情報学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16",
        "taskId": "admission-2026-文科-0936"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16",
        "taskId": "admission-2026-文科-0937"
      }
    ]
  },
{
    "id": "2026_文科_骏河台大学_12月_0100",
    "university": "骏河台大学(12月)",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-24",
    "applicationEndOnline": "2025-12-04",
    "applicationStartDoc": "2025-11-24",
    "applicationEndDoc": "2025-12-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24",
        "taskId": "admission-2026-文科-0938"
      },
      {
        "faculty": "経済経営学部",
        "dept": "経済経営学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24",
        "taskId": "admission-2026-文科-0939"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "メディア情報学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24",
        "taskId": "admission-2026-文科-0940"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24",
        "taskId": "admission-2026-文科-0941"
      }
    ]
  },
{
    "id": "2026_文科_骏河台大学_2月_0101",
    "university": "骏河台大学(2月)",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-22",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-22",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0942"
      },
      {
        "faculty": "経済経営学部",
        "dept": "経済経営学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0943"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "メディア情報学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0944"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12",
        "taskId": "admission-2026-文科-0945"
      }
    ]
  },
{
    "id": "2026_文科_樱美林大学_第1回_0102",
    "university": "樱美林大学（第1回）",
    "universityBase": "樱美林大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-25",
    "applicationEndOnline": "2025-10-08",
    "applicationStartDoc": "2025-09-25",
    "applicationEndDoc": "2025-10-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "リベラルアーツ学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0946"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（Ｊ方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0947"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（E方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0948"
      },
      {
        "faculty": "ビジネスマネジメント学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0949"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "健康科学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0950"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "スポーツ科学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0951"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "社会福祉専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0952"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "精神保健福祉学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0953"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "実践心理学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0954"
      },
      {
        "faculty": "教育探究科学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-0955"
      }
    ]
  },
{
    "id": "2026_文科_樱美林大学_第2回_0103",
    "university": "樱美林大学（第2回）",
    "universityBase": "樱美林大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-18",
    "applicationEndOnline": "2025-11-28",
    "applicationStartDoc": "2025-11-18",
    "applicationEndDoc": "2025-11-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "リベラルアーツ学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0956"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（Ｊ方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0957"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（E方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0958"
      },
      {
        "faculty": "ビジネスマネジメント学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0959"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "健康科学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0960"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "スポーツ科学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0961"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "社会福祉専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0962"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "精神保健福祉学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0963"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "実践心理学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0964"
      },
      {
        "faculty": "教育探究科学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16",
        "taskId": "admission-2026-文科-0965"
      }
    ]
  },
{
    "id": "2026_文科_圣学院大学_第1回_0104",
    "university": "圣学院大学（第1回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-16",
    "applicationEndOnline": "2025-10-15",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-10-15",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29",
        "taskId": "admission-2026-文科-0966"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29",
        "taskId": "admission-2026-文科-0967"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29",
        "taskId": "admission-2026-文科-0968"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29",
        "taskId": "admission-2026-文科-0969"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29",
        "taskId": "admission-2026-文科-0970"
      }
    ]
  },
{
    "id": "2026_文科_圣学院大学_第2回_0105",
    "university": "圣学院大学（第2回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0971"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0972"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0973"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0974"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-0975"
      }
    ]
  },
{
    "id": "2026_文科_圣学院大学_第3回_0106",
    "university": "圣学院大学（第3回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-20",
    "applicationEndOnline": "2026-02-12",
    "applicationStartDoc": "2026-01-20",
    "applicationEndDoc": "2026-02-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25",
        "taskId": "admission-2026-文科-0976"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25",
        "taskId": "admission-2026-文科-0977"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25",
        "taskId": "admission-2026-文科-0978"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25",
        "taskId": "admission-2026-文科-0979"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25",
        "taskId": "admission-2026-文科-0980"
      }
    ]
  },
{
    "id": "2026_文科_圣学院大学_第4回_0107",
    "university": "圣学院大学（第4回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-24",
    "applicationEndOnline": "2026-03-10",
    "applicationStartDoc": "2026-02-24",
    "applicationEndDoc": "2026-03-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19",
        "taskId": "admission-2026-文科-0981"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19",
        "taskId": "admission-2026-文科-0982"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19",
        "taskId": "admission-2026-文科-0983"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19",
        "taskId": "admission-2026-文科-0984"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19",
        "taskId": "admission-2026-文科-0985"
      }
    ]
  },
{
    "id": "2026_文科_千叶商科大学_10月期_0108",
    "university": "千叶商科大学（10月期）",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-16",
    "applicationEndOnline": "2025-09-25",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-09-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商経学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0986"
      },
      {
        "faculty": "商経学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0987"
      },
      {
        "faculty": "総合政策学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0988"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策情報学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0989"
      },
      {
        "faculty": "サービス創造学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0990"
      },
      {
        "faculty": "人間社会学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-0991"
      }
    ]
  },
{
    "id": "2026_文科_千叶商科大学_12月期_0109",
    "university": "千叶商科大学（12月期）",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-25",
    "applicationEndOnline": "2025-12-03",
    "applicationStartDoc": "2025-11-25",
    "applicationEndDoc": "2025-12-03",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商経学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-0992"
      },
      {
        "faculty": "商経学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-0993"
      },
      {
        "faculty": "総合政策学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-0994"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策情報学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-0995"
      },
      {
        "faculty": "サービス創造学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-0996"
      },
      {
        "faculty": "人間社会学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-0997"
      }
    ]
  },
{
    "id": "2026_文科_千叶商科大学_2月期_0110",
    "university": "千叶商科大学（2月期）",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-06",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商経学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-0998"
      },
      {
        "faculty": "商経学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-0999"
      },
      {
        "faculty": "総合政策学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1000"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策情報学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1001"
      },
      {
        "faculty": "サービス創造学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1002"
      },
      {
        "faculty": "人間社会学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1003"
      }
    ]
  },
{
    "id": "2026_文科_横滨商科大学_A日程_0111",
    "university": "横滨商科大学（A日程）",
    "universityBase": "横滨商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-10-07",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-10-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-1004"
      },
      {
        "faculty": "商学部",
        "dept": "観光マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-1005"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科スポーツマネジメントコース",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-1006"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科情報マネジメントコース",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01",
        "taskId": "admission-2026-文科-1007"
      }
    ]
  },
{
    "id": "2026_文科_横滨商科大学_B日程_0112",
    "university": "横滨商科大学（B日程）",
    "universityBase": "横滨商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-15",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1008"
      },
      {
        "faculty": "商学部",
        "dept": "観光マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1009"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科スポーツマネジメントコース",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1010"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科情報マネジメントコース",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1011"
      }
    ]
  },
{
    "id": "2026_文科_武藏大学_前期_0113",
    "university": "武藏大学（前期）",
    "universityBase": "武藏大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-10",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "日本・東アジア文化学科",
        "examDate": "2025-10-12",
        "interviewDate": "2025-10-12",
        "resultDate": "2025-10-29",
        "taskId": "admission-2026-文科-1012"
      }
    ]
  },
{
    "id": "2026_文科_武藏大学_后期_0114",
    "university": "武藏大学（后期）",
    "universityBase": "武藏大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-23",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-23",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "日本・東アジア文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-02-16",
        "taskId": "admission-2026-文科-1013"
      }
    ]
  },
{
    "id": "2026_文科_独协大学_0115",
    "university": "独协大学",
    "universityBase": "独协大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-07",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "ドイツ語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1014"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1015"
      },
      {
        "faculty": "外国語学部",
        "dept": "フランス語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1016"
      },
      {
        "faculty": "外国語学部",
        "dept": "交流文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1017"
      },
      {
        "faculty": "国際教養学部",
        "dept": "言語文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1018"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1019"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1020"
      },
      {
        "faculty": "経済学部",
        "dept": "国際環境経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1021"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1022"
      },
      {
        "faculty": "法学部",
        "dept": "国際関係法学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1023"
      },
      {
        "faculty": "法学部",
        "dept": "総合政策学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1024"
      }
    ]
  },
{
    "id": "2026_文科_独协大学_日本高中在读_0116",
    "university": "独协大学（日本高中在读）",
    "universityBase": "独协大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-07",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "ドイツ語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1025"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1026"
      },
      {
        "faculty": "外国語学部",
        "dept": "フランス語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1027"
      },
      {
        "faculty": "外国語学部",
        "dept": "交流文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1028"
      },
      {
        "faculty": "国際教養学部",
        "dept": "言語文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04",
        "taskId": "admission-2026-文科-1029"
      }
    ]
  },
{
    "id": "2026_文科_东京大学_0117",
    "university": "东京大学",
    "universityBase": "东京大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-05",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文科一類",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-04",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1030"
      },
      {
        "faculty": "文科二類",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-04",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1031"
      },
      {
        "faculty": "文科三類",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-04",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1032"
      }
    ]
  },
{
    "id": "2026_文科_京都大学_0118",
    "university": "京都大学",
    "universityBase": "京都大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1033"
      }
    ]
  },
{
    "id": "2026_文科_京都大学_0119",
    "university": "京都大学",
    "universityBase": "京都大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1034"
      }
    ]
  },
{
    "id": "2026_文科_专修大学_EJU利用_0120",
    "university": "专修大学（EJU利用）",
    "universityBase": "专修大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-29",
    "applicationEndOnline": "2025-11-04",
    "applicationStartDoc": "2025-11-05",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1035"
      },
      {
        "faculty": "経済学部",
        "dept": "生活環境経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1036"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1037"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1038"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1039"
      }
    ]
  },
{
    "id": "2026_文科_专修大学_EJU_校内考_0121",
    "university": "专修大学（EJU+校内考）",
    "universityBase": "专修大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-29",
    "applicationEndOnline": "2025-11-04",
    "applicationStartDoc": "2025-11-05",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-10",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1040"
      },
      {
        "faculty": "経営学部",
        "dept": "ビジネスデザイン学科",
        "examDate": "2026-01-10",
        "interviewDate": "",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1041"
      },
      {
        "faculty": "商学部",
        "dept": "マーケティング学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1042"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1043"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1044"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1045"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1046"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1047"
      },
      {
        "faculty": "文学部",
        "dept": "環境地理学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1048"
      },
      {
        "faculty": "文学部",
        "dept": "ジャーナリズム学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1049"
      },
      {
        "faculty": "人間科学部",
        "dept": "心理学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1050"
      },
      {
        "faculty": "人間科学部",
        "dept": "社会学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1051"
      },
      {
        "faculty": "国際コミュニケーション学部",
        "dept": "日本語学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1052"
      },
      {
        "faculty": "国際コミュニケーション学部",
        "dept": "異文化コミュニケーション学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23",
        "taskId": "admission-2026-文科-1053"
      }
    ]
  },
{
    "id": "2026_文科_城西大学_本学独自试验_0122",
    "university": "城西大学（本学独自试验）",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-20",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1054"
      },
      {
        "faculty": "現代政策学部",
        "dept": "社会経済システム学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1055"
      },
      {
        "faculty": "経営学部",
        "dept": "マネジメント総合学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1056"
      }
    ]
  },
{
    "id": "2026_文科_城西大学_1期EJU利用_0123",
    "university": "城西大学（1期EJU利用）",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-25",
    "applicationEndOnline": "2025-12-05",
    "applicationStartDoc": "2025-11-25",
    "applicationEndDoc": "2025-12-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1057"
      },
      {
        "faculty": "現代政策学部",
        "dept": "社会経済システム学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1058"
      },
      {
        "faculty": "経営学部",
        "dept": "マネジメント総合学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1059"
      }
    ]
  },
{
    "id": "2026_文科_城西大学_2期EJU利用_0124",
    "university": "城西大学（2期EJU利用）",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-05",
    "applicationEndOnline": "2026-02-13",
    "applicationStartDoc": "2026-02-05",
    "applicationEndDoc": "2026-02-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-1060"
      },
      {
        "faculty": "現代政策学部",
        "dept": "社会経済システム学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-1061"
      },
      {
        "faculty": "経営学部",
        "dept": "マネジメント総合学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-1062"
      }
    ]
  },
{
    "id": "2026_文科_山口大学_0125",
    "university": "山口大学",
    "universityBase": "山口大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-08-20",
    "applicationEndOnline": "2025-09-02",
    "applicationStartDoc": "2025-08-20",
    "applicationEndDoc": "2025-09-02",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-03",
        "taskId": "admission-2026-文科-1063"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-03",
        "taskId": "admission-2026-文科-1064"
      },
      {
        "faculty": "経済学部",
        "dept": "観光政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-03",
        "taskId": "admission-2026-文科-1065"
      }
    ]
  },
{
    "id": "2026_文科_江户川大学_1期_0126",
    "university": "江户川大学（1期）",
    "universityBase": "江户川大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-24",
    "applicationEndOnline": "2025-11-28",
    "applicationStartDoc": "2025-11-24",
    "applicationEndDoc": "2025-11-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "人間心理学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1066"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1067"
      },
      {
        "faculty": "社会学部",
        "dept": "経営社会学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1068"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "マス・コミュニケーション学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1069"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "情報文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1070"
      }
    ]
  },
{
    "id": "2026_文科_江户川大学_2期_0127",
    "university": "江户川大学（2期）",
    "universityBase": "江户川大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-09",
    "applicationEndOnline": "2026-02-16",
    "applicationStartDoc": "2026-02-09",
    "applicationEndDoc": "2026-02-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "人間心理学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26",
        "taskId": "admission-2026-文科-1071"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26",
        "taskId": "admission-2026-文科-1072"
      },
      {
        "faculty": "社会学部",
        "dept": "経営社会学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26",
        "taskId": "admission-2026-文科-1073"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "マス・コミュニケーション学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26",
        "taskId": "admission-2026-文科-1074"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "情報文化学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26",
        "taskId": "admission-2026-文科-1075"
      }
    ]
  },
{
    "id": "2026_文科_大阪大学_0128",
    "university": "大阪大学",
    "universityBase": "大阪大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-15",
    "applicationEndOnline": "2026-01-08",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1076"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1077"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科中国語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1078"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科朝鮮語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1079"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科モンゴル語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1080"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科インドネシア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1081"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科フィリピン語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1082"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科タイ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1083"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ベトナム語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1084"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ビルマ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1085"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ヒンディー語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1086"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ウルドゥー語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1087"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科アラビア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1088"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ペルシア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1089"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科トルコ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1090"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科スワヒリ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1091"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ロシア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1092"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ハンガリー語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1093"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科デンマーク語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1094"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科スウェーデン語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1095"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ドイツ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1096"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科英語語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1097"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科フランス語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1098"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科イタリア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1099"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科スペイン語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1100"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ポルトガル語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1101"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科日本語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1102"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1103"
      },
      {
        "faculty": "法学部",
        "dept": "国際公共政策学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1104"
      },
      {
        "faculty": "経済学部",
        "dept": "経済・経営学部",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-03",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1105"
      }
    ]
  },
{
    "id": "2026_文科_北海道大学_0129",
    "university": "北海道大学",
    "universityBase": "北海道大学",
    "type": "公立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-25",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-09-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09",
        "taskId": "admission-2026-文科-1106"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09",
        "taskId": "admission-2026-文科-1107"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09",
        "taskId": "admission-2026-文科-1108"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09",
        "taskId": "admission-2026-文科-1109"
      }
    ]
  },
{
    "id": "2026_文科_横滨市立大学_第一期_0130",
    "university": "横滨市立大学（第一期）",
    "universityBase": "横滨市立大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-04",
    "applicationEndOnline": "2025-09-08",
    "applicationStartDoc": "2025-09-04",
    "applicationEndDoc": "2025-09-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際教養学部",
        "dept": "教養学系・都市学系",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-1110"
      },
      {
        "faculty": "国際商学部",
        "dept": "国際商学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-1111"
      },
      {
        "faculty": "データサイエンス学部",
        "dept": "データサイエンス学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-11-04",
        "taskId": "admission-2026-文科-1112"
      }
    ]
  },
{
    "id": "2026_文科_横滨市立大学_第二期_0131",
    "university": "横滨市立大学（第二期）",
    "universityBase": "横滨市立大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-01-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際教養学部",
        "dept": "教養学系・都市学系",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1113"
      },
      {
        "faculty": "国際商学部",
        "dept": "国際商学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1114"
      }
    ]
  },
{
    "id": "2026_文科_东京外国语大学_0132",
    "university": "东京外国语大学",
    "universityBase": "东京外国语大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-14",
    "applicationEndOnline": "2025-10-17",
    "applicationStartDoc": "2025-10-14",
    "applicationEndDoc": "2025-10-17",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "言語文化学部",
        "dept": "",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1115"
      },
      {
        "faculty": "国际日语学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-07-29",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1116"
      },
      {
        "faculty": "国際社会学部",
        "dept": "",
        "examDate": "2025-11-30",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1117"
      },
      {
        "faculty": "言語文化学部",
        "dept": "",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1239"
      },
      {
        "faculty": "国際社会学部",
        "dept": "",
        "examDate": "2025-11-30",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1240"
      }
    ]
  },
{
    "id": "2026_文科_东京经济大学_0133",
    "university": "东京经济大学",
    "universityBase": "东京经济大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-14",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1118"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1119"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1120"
      },
      {
        "faculty": "経営学部",
        "dept": "流通マーケティング学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1121"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "メディア社会学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1122"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1123"
      },
      {
        "faculty": "現代法学部",
        "dept": "現代法学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1124"
      }
    ]
  },
{
    "id": "2026_文科_大正大学_0134",
    "university": "大正大学",
    "universityBase": "大正大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-08",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "仏教学部",
        "dept": "仏教学科仏教学",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1125"
      },
      {
        "faculty": "仏教学部",
        "dept": "仏教学科仏教文化遺産",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1126"
      },
      {
        "faculty": "仏教学部",
        "dept": "仏教学科宗学",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1127"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1128"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科哲学・宗教文化",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1129"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科国際文化",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1130"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1131"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科東洋史",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1132"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科文化財・考古学",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1133"
      },
      {
        "faculty": "表現学部",
        "dept": "表現文化学科ライフデザイン",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1134"
      },
      {
        "faculty": "表現学部",
        "dept": "表現文化学科クリエイティブライティング",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1135"
      },
      {
        "faculty": "表現学部",
        "dept": "表現文化学科情報文化でサイン",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1136"
      },
      {
        "faculty": "表現学部",
        "dept": "メディア表現学科放送・映像メディア",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1137"
      },
      {
        "faculty": "表現学部",
        "dept": "メディア表現学科アート＆エンターテインメントワーク",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1138"
      },
      {
        "faculty": "人間学部",
        "dept": "人間科学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1139"
      },
      {
        "faculty": "人間学部",
        "dept": "社会福祉学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1140"
      },
      {
        "faculty": "臨床心理学部",
        "dept": "臨床心理学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1141"
      },
      {
        "faculty": "地域創生学部",
        "dept": "地域創生学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1142"
      },
      {
        "faculty": "地域創生学部",
        "dept": "公共政策学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19",
        "taskId": "admission-2026-文科-1143"
      }
    ]
  },
{
    "id": "2026_文科_九州大学_0135",
    "university": "九州大学",
    "universityBase": "九州大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-11-04",
    "applicationEndDoc": "2025-11-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "共創学部",
        "dept": "",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1144"
      },
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1145"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1146"
      },
      {
        "faculty": "経済学部",
        "dept": "経済・経営学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1147"
      }
    ]
  },
{
    "id": "2026_文科_名古屋大学_0136",
    "university": "名古屋大学",
    "universityBase": "名古屋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-24",
    "applicationEndOnline": "2025-12-04",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2026-01-30",
        "interviewDate": "2026-01-30",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1148"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-30",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1149"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-01-29",
        "interviewDate": "2026-01-29",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1150"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-01-29",
        "interviewDate": "2026-01-29",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1151"
      }
    ]
  },
{
    "id": "2026_文科_东北大学_0137",
    "university": "东北大学",
    "universityBase": "东北大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-03",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2026-02-02",
    "applicationEndDoc": "2026-02-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "人文社会学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18",
        "taskId": "admission-2026-文科-1152"
      }
    ]
  },
{
    "id": "2026_文科_东北大学_0138",
    "university": "东北大学",
    "universityBase": "东北大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-03",
    "applicationEndOnline": "2026-02-05",
    "applicationStartDoc": "2026-02-02",
    "applicationEndDoc": "2026-02-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "教育学部",
        "dept": "教育科学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18",
        "taskId": "admission-2026-文科-1153"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18",
        "taskId": "admission-2026-文科-1154"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18",
        "taskId": "admission-2026-文科-1155"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18",
        "taskId": "admission-2026-文科-1156"
      }
    ]
  },
{
    "id": "2026_文科_一桥大学_0139",
    "university": "一桥大学",
    "universityBase": "一桥大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1157"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1158"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1159"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1160"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1161"
      }
    ]
  },
{
    "id": "2026_文科_东京都立大学_0140",
    "university": "东京都立大学",
    "universityBase": "东京都立大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-04",
    "applicationEndOnline": "2025-12-08",
    "applicationStartDoc": "2025-12-04",
    "applicationEndDoc": "2025-12-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会学部",
        "dept": "人文社会学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1162"
      },
      {
        "faculty": "人文社会学部",
        "dept": "人文学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1163"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1164"
      }
    ]
  },
{
    "id": "2026_文科_山口大学_0141",
    "university": "山口大学",
    "universityBase": "山口大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1165"
      },
      {
        "faculty": "教育学部",
        "dept": "学校教育教員養成課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1166"
      }
    ]
  },
{
    "id": "2026_文科_广岛大学_2月募集_0142",
    "university": "广岛大学（2月募集）",
    "universityBase": "广岛大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-08",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "総合科学部",
        "dept": "総合科学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1167"
      },
      {
        "faculty": "総合科学部",
        "dept": "国際共創学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1168"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1169"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1170"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1171"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1172"
      },
      {
        "faculty": "医学部",
        "dept": "保健学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08",
        "taskId": "admission-2026-文科-1173"
      }
    ]
  },
{
    "id": "2026_文科_广岛大学_3月募集_0143",
    "university": "广岛大学（3月募集）",
    "universityBase": "广岛大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-08",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "総合科学部",
        "dept": "総合科学科",
        "examDate": "",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20",
        "taskId": "admission-2026-文科-1174"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20",
        "taskId": "admission-2026-文科-1175"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-03-12",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20",
        "taskId": "admission-2026-文科-1176"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20",
        "taskId": "admission-2026-文科-1177"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-03-12",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20",
        "taskId": "admission-2026-文科-1178"
      }
    ]
  },
{
    "id": "2026_文科_大阪公立大学_0144",
    "university": "大阪公立大学",
    "universityBase": "大阪公立大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-10",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-12-17",
    "applicationEndDoc": "2025-12-22",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "現代システム科学域",
        "dept": "環境社会システム学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1179"
      },
      {
        "faculty": "現代システム科学域",
        "dept": "教育福祉学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1180"
      },
      {
        "faculty": "現代システム科学域",
        "dept": "心理学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1181"
      },
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1182"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1183"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1184"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1185"
      }
    ]
  },
{
    "id": "2026_文科_御茶水女子大学_0145",
    "university": "御茶水女子大学",
    "universityBase": "御茶水女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-09",
    "applicationEndOnline": "2025-12-11",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文教育学部",
        "dept": "人文科学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1186"
      },
      {
        "faculty": "文教育学部",
        "dept": "言語文化学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1187"
      },
      {
        "faculty": "文教育学部",
        "dept": "人間社会科学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1188"
      },
      {
        "faculty": "生活科学部",
        "dept": "人間生活学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1189"
      },
      {
        "faculty": "生活科学部",
        "dept": "心理学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1190"
      },
      {
        "faculty": "共創工学部",
        "dept": "文化情報工学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1191"
      }
    ]
  },
{
    "id": "2026_文科_埼玉大学_0146",
    "university": "埼玉大学",
    "universityBase": "埼玉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-19",
    "applicationEndOnline": "2026-01-26",
    "applicationStartDoc": "2026-01-19",
    "applicationEndDoc": "2026-01-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "教養学部",
        "dept": "教養学科",
        "examDate": "",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1192"
      }
    ]
  },
{
    "id": "2026_文科_埼玉大学_0147",
    "university": "埼玉大学",
    "universityBase": "埼玉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-19",
    "applicationEndOnline": "2026-02-26",
    "applicationStartDoc": "2026-01-19",
    "applicationEndDoc": "2026-01-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科（昼間コース）",
        "examDate": "2026-02-17",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1193"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-24",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1194"
      }
    ]
  },
{
    "id": "2026_文科_城西国际大学_0148",
    "university": "城西国际大学",
    "universityBase": "城西国际大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-17",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-14",
    "applicationEndDoc": "2026-01-29",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際人文学部",
        "dept": "国際文化学部",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1195"
      },
      {
        "faculty": "国際人文学部",
        "dept": "国際交流学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1196"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1197"
      },
      {
        "faculty": "経営情報学部",
        "dept": "総合経営学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1198"
      },
      {
        "faculty": "メディア学部",
        "dept": "メディア情報学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03",
        "taskId": "admission-2026-文科-1199"
      }
    ]
  },
{
    "id": "2026_文科_横滨国立大学_0149",
    "university": "横滨国立大学",
    "universityBase": "横滨国立大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-16",
    "applicationEndDoc": "2026-01-21",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1200"
      }
    ]
  },
{
    "id": "2026_文科_横滨国立大学_0150",
    "university": "横滨国立大学",
    "universityBase": "横滨国立大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-09",
    "applicationEndDoc": "2026-01-16",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-05",
        "taskId": "admission-2026-文科-1201"
      }
    ]
  },
{
    "id": "2026_文科_静冈大学_0151",
    "university": "静冈大学",
    "universityBase": "静冈大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-12-18",
    "applicationEndDoc": "2025-12-24",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会科",
        "dept": "経済学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-1202"
      },
      {
        "faculty": "人文社会科",
        "dept": "言語文化学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-1203"
      },
      {
        "faculty": "人文社会科",
        "dept": "法学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-1204"
      },
      {
        "faculty": "人文社会科",
        "dept": "社会学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-1205"
      }
    ]
  },
{
    "id": "2026_文科_静冈大学_0152",
    "university": "静冈大学",
    "universityBase": "静冈大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-01-30",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1206"
      }
    ]
  },
{
    "id": "2026_文科_中央学院大学_2期_0153",
    "university": "中央学院大学（2期）",
    "universityBase": "中央学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-20",
    "applicationEndDoc": "2026-02-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-17",
        "taskId": "admission-2026-文科-1207"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-17",
        "taskId": "admission-2026-文科-1208"
      },
      {
        "faculty": "現代教養学部",
        "dept": "現代教養学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-17",
        "taskId": "admission-2026-文科-1209"
      }
    ]
  },
{
    "id": "2026_文科_多摩大学_1期_0154",
    "university": "多摩大学（1期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-12-19",
    "applicationEndDoc": "2026-01-24",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "グローバルスタディーズ学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-29",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1210"
      }
    ]
  },
{
    "id": "2026_文科_多摩大学_2期_0155",
    "university": "多摩大学（2期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-11-27",
    "applicationEndDoc": "2025-12-15",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-12-21",
        "resultDate": "2025-12-24",
        "taskId": "admission-2026-文科-1211"
      }
    ]
  },
{
    "id": "2026_文科_多摩大学_2期_0156",
    "university": "多摩大学（2期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-31",
    "applicationEndDoc": "2026-02-21",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "グローバルスタディーズ学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1212"
      }
    ]
  },
{
    "id": "2026_文科_多摩大学_3期_0157",
    "university": "多摩大学（3期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-22",
    "applicationEndDoc": "2026-02-12",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-02-21",
        "taskId": "admission-2026-文科-1213"
      }
    ]
  },
{
    "id": "2026_文科_多摩大学_3期_0158",
    "university": "多摩大学（3期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-03-01",
    "applicationEndDoc": "2026-03-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "グローバルスタディーズ学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-20",
        "taskId": "admission-2026-文科-1214"
      }
    ]
  },
{
    "id": "2026_文科_多摩大学_期_0159",
    "university": "多摩大学（４期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-02-13",
    "applicationEndDoc": "2026-02-27",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-03-05",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1215"
      }
    ]
  },
{
    "id": "2026_文科_東京富士大学_二次_0160",
    "university": "東京富士大学（二次）",
    "universityBase": "東京富士大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-10",
    "applicationEndOnline": "2026-02-19",
    "applicationStartDoc": "2026-02-10",
    "applicationEndDoc": "2026-02-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経営学科",
        "dept": "",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-1216"
      },
      {
        "faculty": "イベントプロデュース学科",
        "dept": "",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-02",
        "taskId": "admission-2026-文科-1217"
      }
    ]
  },
{
    "id": "2026_文科_明海大学_2期_0161",
    "university": "明海大学(2期）",
    "universityBase": "明海大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-31",
    "applicationEndOnline": "2026-02-09",
    "applicationStartDoc": "2026-01-31",
    "applicationEndDoc": "2026-02-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1218"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1219"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1220"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1221"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1222"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム 学部",
        "dept": "ホスピタリティ・ツーリズム学科観光専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1223"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム 学部",
        "dept": "ホスピタリティ・ツーリズム学科経営情報専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1224"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学科",
        "dept": "グローバル・マネジメント専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1225"
      },
      {
        "faculty": "歯学部",
        "dept": "",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1226"
      }
    ]
  },
{
    "id": "2026_文科_埼玉工业大学_1期_0162",
    "university": "埼玉工业大学（1期）",
    "universityBase": "埼玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-11-05",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-11-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人间社会学部",
        "dept": "情报社会学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-1227"
      },
      {
        "faculty": "人间社会学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01",
        "taskId": "admission-2026-文科-1228"
      }
    ]
  },
{
    "id": "2026_文科_琦玉工业大学_2期_0163",
    "university": "琦玉工业大学（2期）",
    "universityBase": "琦玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-02-03",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-02-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人间社会学部",
        "dept": "情报社会学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1229"
      }
    ]
  },
{
    "id": "2026_文科_埼玉工业大学_2期_0164",
    "university": "埼玉工业大学 （2期）",
    "universityBase": "埼玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-02-03",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-02-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人间社会学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1230"
      }
    ]
  },
{
    "id": "2026_文科_东京情报大学_1期_0165",
    "university": "东京情报大学(1期）",
    "universityBase": "东京情报大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-11",
    "applicationEndOnline": "2025-11-25",
    "applicationStartDoc": "2025-11-11",
    "applicationEndDoc": "2025-11-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "综合情报学部",
        "dept": "综合情报学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1231"
      }
    ]
  },
{
    "id": "2026_文科_东京情报大学_2期_0166",
    "university": "东京情报大学（2期）",
    "universityBase": "东京情报大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-21",
    "applicationEndOnline": "2026-02-09",
    "applicationStartDoc": "2026-01-21",
    "applicationEndDoc": "2026-02-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "综合情报学部",
        "dept": "综合情报学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-04",
        "taskId": "admission-2026-文科-1232"
      }
    ]
  },
{
    "id": "2026_文科_创价大学_0167",
    "university": "创价大学",
    "universityBase": "创价大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-15",
    "applicationEndOnline": "2025-10-15",
    "applicationStartDoc": "2025-09-15",
    "applicationEndDoc": "2025-10-15",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経 済 経 営 学 部",
        "dept": "ビ ジ ネ ス 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1233"
      },
      {
        "faculty": "法 学 部",
        "dept": "法 律 政 治 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1234"
      },
      {
        "faculty": "文 学 部",
        "dept": "人 間 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1235"
      },
      {
        "faculty": "教育学部",
        "dept": "心 理 ・ 教 育 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1236"
      },
      {
        "faculty": "教育学部",
        "dept": "児 童 教 育 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1237"
      },
      {
        "faculty": "国 際 教 養 学 部",
        "dept": "国 際 教 養 学 科",
        "examDate": "",
        "interviewDate": "2025-10-24",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1238"
      }
    ]
  },
{
    "id": "2026_文科_千叶大学_0168",
    "university": "千叶大学",
    "universityBase": "千叶大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国际教养学部",
        "dept": "国际教养学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1241"
      }
    ]
  },
{
    "id": "2026_文科_千叶大学_0169",
    "university": "千叶大学",
    "universityBase": "千叶大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-28",
    "applicationEndOnline": "2025-11-06",
    "applicationStartDoc": "2025-11-04",
    "applicationEndDoc": "2025-11-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-12",
        "taskId": "admission-2026-文科-1242"
      }
    ]
  },
{
    "id": "2026_文科_千叶大学_0170",
    "university": "千叶大学",
    "universityBase": "千叶大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-15",
    "applicationEndOnline": "2025-10-22",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-10-22",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法政经学部",
        "dept": "法政経学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-12-17",
        "taskId": "admission-2026-文科-1243"
      }
    ]
  },
{
    "id": "2026_文科_千叶大学_0171",
    "university": "千叶大学",
    "universityBase": "千叶大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-22",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-01-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "教育学部",
        "dept": "中学校コース・国語科教育分野",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1244"
      },
      {
        "faculty": "教育学部",
        "dept": "中学校コース・社会科教育分野",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1245"
      },
      {
        "faculty": "教育学部",
        "dept": "英語教育コース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1246"
      },
      {
        "faculty": "教育学部",
        "dept": "特別支援教育コース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1247"
      },
      {
        "faculty": "教育学部",
        "dept": "乳幼児教育コース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1248"
      }
    ]
  },
{
    "id": "2026_文科_千叶大学_0172",
    "university": "千叶大学",
    "universityBase": "千叶大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-24",
    "applicationEndOnline": "2025-10-31",
    "applicationStartDoc": "2025-10-24",
    "applicationEndDoc": "2025-10-31",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "园艺学部",
        "dept": "食料資源経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-05",
        "taskId": "admission-2026-文科-1249"
      }
    ]
  },
{
    "id": "2026_文科_国际基督教大学_4月入学_0173",
    "university": "国际基督教大学（4月入学）",
    "universityBase": "国际基督教大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-09",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "教養学部",
        "dept": "アーツ・サイエンス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1250"
      }
    ]
  },
{
    "id": "2026_文科_国际基督教大学_9月入学_0174",
    "university": "国际基督教大学（9月入学）",
    "universityBase": "国际基督教大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-09",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "教養学部",
        "dept": "アーツ・サイエンス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27",
        "taskId": "admission-2026-文科-1251"
      }
    ]
  },
{
    "id": "2026_文科_帝京平成大学_1期_0175",
    "university": "帝京平成大学（1期）",
    "universityBase": "帝京平成大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-11-05",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会学部",
        "dept": "人间文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1252"
      },
      {
        "faculty": "人文社会学部",
        "dept": "经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1253"
      },
      {
        "faculty": "人文社会学部",
        "dept": "观光经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10",
        "taskId": "admission-2026-文科-1254"
      }
    ]
  },
{
    "id": "2026_文科_帝京平成大学_2期_0176",
    "university": "帝京平成大学（2期）",
    "universityBase": "帝京平成大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-19",
    "applicationEndDoc": "2026-02-02",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会学部",
        "dept": "人间文化学科",
        "examDate": "2026-03-06",
        "interviewDate": "2026-03-06",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1255"
      },
      {
        "faculty": "人文社会学部",
        "dept": "经营学科",
        "examDate": "2026-03-06",
        "interviewDate": "2026-03-06",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1256"
      },
      {
        "faculty": "人文社会学部",
        "dept": "观光经营学科",
        "examDate": "2026-03-06",
        "interviewDate": "2026-03-06",
        "resultDate": "2026-03-10",
        "taskId": "admission-2026-文科-1257"
      }
    ]
  },
{
    "id": "2026_文科_西武文理大学_1期_0177",
    "university": "西武文理大学（1期）",
    "universityBase": "西武文理大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-13",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "サービス経営学部",
        "dept": "サービス経営学科",
        "examDate": "2026-01-17",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-28",
        "taskId": "admission-2026-文科-1258"
      }
    ]
  },
{
    "id": "2026_文科_西武文理大学_2期_0178",
    "university": "西武文理大学（2期）",
    "universityBase": "西武文理大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-16",
    "applicationEndOnline": "2026-02-25",
    "applicationStartDoc": "2026-02-16",
    "applicationEndDoc": "2026-02-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "サービス経営学部",
        "dept": "サービス経営学科",
        "examDate": "2026-03-05",
        "interviewDate": "2026-03-05",
        "resultDate": "2026-03-09",
        "taskId": "admission-2026-文科-1259"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_1期_中文项目_0179",
    "university": "山梨学院大学（1期）中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-08",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-1260"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_2期_中文项目_0180",
    "university": "山梨学院大学（2期）中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-12",
        "taskId": "admission-2026-文科-1261"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_3期_中文项目_0181",
    "university": "山梨学院大学（3期）中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-30",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-13",
        "taskId": "admission-2026-文科-1262"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_1期_日语项目_0182",
    "university": "山梨学院大学（1期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-08",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-1263"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10",
        "taskId": "admission-2026-文科-1264"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_2期_日语项目_0183",
    "university": "山梨学院大学（2期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-28",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-12",
        "taskId": "admission-2026-文科-1265"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-12",
        "taskId": "admission-2026-文科-1266"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_3期_日语项目_0184",
    "university": "山梨学院大学（3期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-30",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2025-02-13",
        "taskId": "admission-2026-文科-1267"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2025-02-13",
        "taskId": "admission-2026-文科-1268"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_4期_日语项目_0185",
    "university": "山梨学院大学（4期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-02",
    "applicationEndOnline": "2026-02-18",
    "applicationStartDoc": "2026-02-02",
    "applicationEndDoc": "2026-02-20",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2025-03-06",
        "taskId": "admission-2026-文科-1269"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2025-03-06",
        "taskId": "admission-2026-文科-1270"
      }
    ]
  },
{
    "id": "2026_文科_山梨学院大学_5期_日语项目_0186",
    "university": "山梨学院大学（5期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-23",
    "applicationEndOnline": "2026-03-07",
    "applicationStartDoc": "2026-02-23",
    "applicationEndDoc": "2026-03-09",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-03-11",
        "interviewDate": "2026-03-11",
        "resultDate": "2025-03-18",
        "taskId": "admission-2026-文科-1271"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-03-11",
        "interviewDate": "2026-03-11",
        "resultDate": "2025-03-18",
        "taskId": "admission-2026-文科-1272"
      }
    ]
  },
{
    "id": "2026_文科_至诚馆大学_1期_0187",
    "university": "至诚馆大学（1期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-19",
    "applicationEndOnline": "2025-10-01",
    "applicationStartDoc": "2025-09-19",
    "applicationEndDoc": "2025-10-01",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-21",
        "taskId": "admission-2026-文科-1273"
      }
    ]
  },
{
    "id": "2026_文科_至诚馆大学_2期_0188",
    "university": "至诚馆大学（2期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-17",
    "applicationEndOnline": "2025-10-29",
    "applicationStartDoc": "2025-10-17",
    "applicationEndDoc": "2025-10-29",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-18",
        "taskId": "admission-2026-文科-1274"
      }
    ]
  },
{
    "id": "2026_文科_至诚馆大学_3期_0189",
    "university": "至诚馆大学（3期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-14",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-14",
    "applicationEndDoc": "2025-11-26",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16",
        "taskId": "admission-2026-文科-1275"
      }
    ]
  },
{
    "id": "2026_文科_至诚馆大学_4期_0190",
    "university": "至诚馆大学（4期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-14",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2026-01-24",
        "interviewDate": "2026-01-24",
        "resultDate": "2026-02-03",
        "taskId": "admission-2026-文科-1276"
      }
    ]
  },
{
    "id": "2026_文科_至诚馆大学_5期_0191",
    "university": "至诚馆大学（5期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-06",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-06",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2026-02-14",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-24",
        "taskId": "admission-2026-文科-1277"
      }
    ]
  },
{
    "id": "2026_文科_至诚馆大学_5期_0192",
    "university": "至诚馆大学（5期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-17",
    "applicationEndOnline": "2026-02-25",
    "applicationStartDoc": "2026-02-17",
    "applicationEndDoc": "2026-02-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-13",
        "taskId": "admission-2026-文科-1278"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_1期_0193",
    "university": "东京福祉大学（1期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-08",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-24",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-1279"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-1280"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-1281"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11",
        "taskId": "admission-2026-文科-1282"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_2期_0194",
    "university": "东京福祉大学（2期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-29",
    "applicationEndOnline": "2025-10-22",
    "applicationStartDoc": "2025-09-29",
    "applicationEndDoc": "2025-10-22",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08",
        "taskId": "admission-2026-文科-1283"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08",
        "taskId": "admission-2026-文科-1284"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08",
        "taskId": "admission-2026-文科-1285"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08",
        "taskId": "admission-2026-文科-1286"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_3期_0195",
    "university": "东京福祉大学（3期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06",
        "taskId": "admission-2026-文科-1287"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06",
        "taskId": "admission-2026-文科-1288"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06",
        "taskId": "admission-2026-文科-1289"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06",
        "taskId": "admission-2026-文科-1290"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_4期_0196",
    "university": "东京福祉大学（4期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-25",
    "applicationEndOnline": "2026-01-21",
    "applicationStartDoc": "2025-11-25",
    "applicationEndDoc": "2026-01-21",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07",
        "taskId": "admission-2026-文科-1291"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07",
        "taskId": "admission-2026-文科-1292"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07",
        "taskId": "admission-2026-文科-1293"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07",
        "taskId": "admission-2026-文科-1294"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_5期_0197",
    "university": "东京福祉大学（5期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-10",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-1295"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-1296"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-1297"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28",
        "taskId": "admission-2026-文科-1298"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_6期_0198",
    "university": "东京福祉大学（6期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-16",
    "applicationEndOnline": "2026-02-25",
    "applicationStartDoc": "2026-02-16",
    "applicationEndDoc": "2026-02-25",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14",
        "taskId": "admission-2026-文科-1299"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14",
        "taskId": "admission-2026-文科-1300"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14",
        "taskId": "admission-2026-文科-1301"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14",
        "taskId": "admission-2026-文科-1302"
      }
    ]
  },
{
    "id": "2026_文科_东京福祉大学_7期_0199",
    "university": "东京福祉大学（7期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-03-02",
    "applicationEndOnline": "2026-03-10",
    "applicationStartDoc": "2026-03-02",
    "applicationEndDoc": "2026-03-10",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21",
        "taskId": "admission-2026-文科-1303"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21",
        "taskId": "admission-2026-文科-1304"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21",
        "taskId": "admission-2026-文科-1305"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21",
        "taskId": "admission-2026-文科-1306"
      }
    ]
  },
{
    "id": "2026_文科_東京経済大学_0200",
    "university": "東京経済大学",
    "universityBase": "東京経済大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-14",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-14",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1307"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1308"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1309"
      },
      {
        "faculty": "経営学部",
        "dept": "流通マーケティング学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1310"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "メーデイア社会学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1311"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1312"
      },
      {
        "faculty": "現代法学部",
        "dept": "現代法学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09",
        "taskId": "admission-2026-文科-1313"
      }
    ]
  },
{
    "id": "2026_文科_成蹊大学_0201",
    "university": "成蹊大学",
    "universityBase": "成蹊大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-24",
    "applicationEndOnline": "2025-10-08",
    "applicationStartDoc": "2025-09-24",
    "applicationEndDoc": "2025-10-08",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1314"
      },
      {
        "faculty": "経営学部",
        "dept": "総合経営学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1315"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1316"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1317"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1318"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1319"
      },
      {
        "faculty": "文学部",
        "dept": "国際文学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1320"
      },
      {
        "faculty": "文学部",
        "dept": "現代社会学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21",
        "taskId": "admission-2026-文科-1321"
      }
    ]
  },
{
    "id": "2026_文科_山梨大学_0202",
    "university": "山梨大学",
    "universityBase": "山梨大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "工学部",
        "dept": "クリーンエネルギー化学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1322"
      },
      {
        "faculty": "工学部",
        "dept": "応用化学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1323"
      },
      {
        "faculty": "工学部",
        "dept": "土木環境工学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1324"
      },
      {
        "faculty": "工学部",
        "dept": "コンピュータ理工学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1325"
      },
      {
        "faculty": "工学部",
        "dept": "機械工学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1326"
      },
      {
        "faculty": "工学部",
        "dept": "メカトロニクス",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1327"
      }
    ]
  },
{
    "id": "2026_文科_北海道教育大学_0203",
    "university": "北海道教育大学",
    "universityBase": "北海道教育大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "札幌校",
        "dept": "学校教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1328"
      },
      {
        "faculty": "札幌校",
        "dept": "特別支援教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1329"
      },
      {
        "faculty": "札幌校",
        "dept": "言語・社会教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1330"
      },
      {
        "faculty": "札幌校",
        "dept": "理数教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1331"
      },
      {
        "faculty": "札幌校",
        "dept": "生活創造教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1332"
      },
      {
        "faculty": "旭川校",
        "dept": "教育発達専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1333"
      },
      {
        "faculty": "旭川校",
        "dept": "国語教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1334"
      },
      {
        "faculty": "旭川校",
        "dept": "英語教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1335"
      },
      {
        "faculty": "旭川校",
        "dept": "社会科教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1336"
      },
      {
        "faculty": "旭川校",
        "dept": "数学教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1337"
      },
      {
        "faculty": "旭川校",
        "dept": "理科教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1338"
      },
      {
        "faculty": "旭川校",
        "dept": "生活・技術教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1339"
      },
      {
        "faculty": "釧路校",
        "dept": "地域学校教育実践専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1340"
      },
      {
        "faculty": "函館校",
        "dept": "地域協働専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1341"
      }
    ]
  },
{
    "id": "2026_文科_弘前大学_0204",
    "university": "弘前大学",
    "universityBase": "弘前大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "人文社会科学部",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1342"
      },
      {
        "faculty": "教育学部",
        "dept": "初等中等教育専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1343"
      },
      {
        "faculty": "教育学部",
        "dept": "特別支援教育専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1344"
      },
      {
        "faculty": "教育学部",
        "dept": "養護教諭養成課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1345"
      }
    ]
  },
{
    "id": "2026_文科_岩手大学_0205",
    "university": "岩手大学",
    "universityBase": "岩手大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "人間文化課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1346"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "地域政策課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1347"
      }
    ]
  },
{
    "id": "2026_文科_秋田大学_0206",
    "university": "秋田大学",
    "universityBase": "秋田大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-17",
    "applicationEndOnline": "2025-12-19",
    "applicationStartDoc": "2025-12-17",
    "applicationEndDoc": "2025-12-19",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際資源学部",
        "dept": "資源政策コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1348"
      },
      {
        "faculty": "国際資源学部",
        "dept": "資源地球科学コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1349"
      },
      {
        "faculty": "国際資源学部",
        "dept": "資源開発環境コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1350"
      },
      {
        "faculty": "教育文化学部",
        "dept": "初等中等教育コース一般型",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1351"
      },
      {
        "faculty": "教育文化学部",
        "dept": "初等中等教育コース英语型",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1352"
      },
      {
        "faculty": "教育文化学部",
        "dept": "特別支援教育コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1353"
      },
      {
        "faculty": "教育文化学部",
        "dept": "こども発達コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1354"
      },
      {
        "faculty": "教育文化学部",
        "dept": "地域文化学科",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1355"
      }
    ]
  },
{
    "id": "2026_文科_山形大学_0207",
    "university": "山形大学",
    "universityBase": "山形大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-12",
    "applicationEndOnline": "2025-12-23",
    "applicationStartDoc": "2025-12-19",
    "applicationEndDoc": "2025-12-23",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "人间文化コース",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1356"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "综合法律・地域公共政策・经济管理コース",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-06",
        "taskId": "admission-2026-文科-1357"
      }
    ]
  },
{
    "id": "2026_文科_福岛大学_0208",
    "university": "福岛大学",
    "universityBase": "福岛大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-29",
    "applicationEndOnline": "2025-12-02",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人間発達文化学類",
        "dept": "教育実践コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1358"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "心理学・幼児教育コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1359"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "特別支援・生活科学コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1360"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "人文科学コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1361"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "数理自然科学コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1362"
      },
      {
        "faculty": "行政政策学類",
        "dept": "地域政策と法コース",
        "examDate": "",
        "interviewDate": "2026-02-12",
        "resultDate": "2026-02-19",
        "taskId": "admission-2026-文科-1363"
      },
      {
        "faculty": "行政政策学類",
        "dept": "地域社会と文化コース",
        "examDate": "",
        "interviewDate": "2026-02-12",
        "resultDate": "2026-02-19",
        "taskId": "admission-2026-文科-1364"
      },
      {
        "faculty": "経済経営学類",
        "dept": "経済学コース",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-1365"
      },
      {
        "faculty": "経済経営学類",
        "dept": "経営学コース",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-10",
        "taskId": "admission-2026-文科-1366"
      }
    ]
  },
{
    "id": "2026_文科_茨城大学_0209",
    "university": "茨城大学",
    "universityBase": "茨城大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-10",
    "applicationEndOnline": "2026-01-22",
    "applicationStartDoc": "2026-01-20",
    "applicationEndDoc": "2026-01-22",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "现代社会学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20",
        "taskId": "admission-2026-文科-1367"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "法律经济学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20",
        "taskId": "admission-2026-文科-1368"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "人间文化学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20",
        "taskId": "admission-2026-文科-1369"
      },
      {
        "faculty": "教育学部",
        "dept": "学校教育教員養成課程教科教育コース",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20",
        "taskId": "admission-2026-文科-1370"
      },
      {
        "faculty": "教育学部",
        "dept": "養護教諭養成課程",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20",
        "taskId": "admission-2026-文科-1371"
      }
    ]
  },
{
    "id": "2026_文科_宇都宮大学_0210",
    "university": "宇都宮大学",
    "universityBase": "宇都宮大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-07",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-07",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国际学部",
        "dept": "国际学科",
        "examDate": "2026-01-27",
        "interviewDate": "2026-01-27",
        "resultDate": "2026-02-11",
        "taskId": "admission-2026-文科-1372"
      }
    ]
  },
{
    "id": "2026_文科_群馬大学_0211",
    "university": "群馬大学",
    "universityBase": "群馬大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "共同教育学部",
        "dept": "学校教育教員養成課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07",
        "taskId": "admission-2026-文科-1373"
      }
    ]
  },
{
    "id": "2026_文科_东京学艺大学_0212",
    "university": "东京学艺大学",
    "universityBase": "东京学艺大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-09",
    "applicationEndOnline": "2025-12-18",
    "applicationStartDoc": "2025-12-16",
    "applicationEndDoc": "2025-12-18",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 国 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1374"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 社 会 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1375"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 家 庭 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1376"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 英 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1377"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ類現代教育実践コース",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1378"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 幼 児 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1379"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 国 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1380"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 社 会 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1381"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 家 庭 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1382"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 英 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1383"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｃ 類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1384"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｄ 類 養 護 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1385"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ類生涯学習・文化遺産教育コース",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1386"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 カ ウ ン セ リ ン グ コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1387"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ類ソーシャルワークコース",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1388"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 多 文 化 共 生 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1389"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 情 報 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1390"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 表 現 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1391"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 生 涯 ス ポ ー ツ コ ー ス",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06",
        "taskId": "admission-2026-文科-1392"
      }
    ]
  },
{
    "id": "2026_文科_东京艺术大学_0213",
    "university": "东京艺术大学",
    "universityBase": "东京艺术大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "美術学部",
        "dept": "絵画科日本画専攻",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1393"
      },
      {
        "faculty": "美術学部",
        "dept": "絵画科油画専攻",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1394"
      },
      {
        "faculty": "美術学部",
        "dept": "彫刻科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1395"
      },
      {
        "faculty": "美術学部",
        "dept": "工芸科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1396"
      },
      {
        "faculty": "美術学部",
        "dept": "デザイン科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1397"
      },
      {
        "faculty": "美術学部",
        "dept": "建築科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1398"
      },
      {
        "faculty": "美術学部",
        "dept": "先端芸術表現科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1399"
      },
      {
        "faculty": "美術学部",
        "dept": "芸術学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1400"
      },
      {
        "faculty": "音楽学部",
        "dept": "作曲科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1401"
      },
      {
        "faculty": "音楽学部",
        "dept": "声楽科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1402"
      },
      {
        "faculty": "音楽学部",
        "dept": "器楽科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1403"
      },
      {
        "faculty": "音楽学部",
        "dept": "指揮科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1404"
      },
      {
        "faculty": "音楽学部",
        "dept": "邦楽科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1405"
      },
      {
        "faculty": "音楽学部",
        "dept": "楽理科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1406"
      }
    ]
  },
{
    "id": "2026_文科_新潟大学_0214",
    "university": "新潟大学",
    "universityBase": "新潟大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-19",
    "applicationEndOnline": "2026-01-29",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-01-29",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1407"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1408"
      },
      {
        "faculty": "経済科学部",
        "dept": "総合経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1409"
      },
      {
        "faculty": "医学部",
        "dept": "保健学科看護学専攻",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1410"
      }
    ]
  },
{
    "id": "2026_文科_item_0215",
    "university": "",
    "universityBase": "",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "recruitmentYear": "2026年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "",
        "dept": "",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1411"
      },
      {
        "faculty": "",
        "dept": "",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1412"
      },
      {
        "faculty": "",
        "dept": "",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2026-文科-1413"
      }
    ]
  },
{
    "id": "2027_文科_早稻田大学_0216",
    "university": "早稻田大学",
    "universityBase": "早稻田大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2026-06-01",
    "applicationEndOnline": "2026-06-18",
    "applicationStartDoc": "2026-06-01",
    "applicationEndDoc": "2026-06-18",
    "recruitmentYear": "2027年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "2026-09-06",
        "interviewDate": "2026-09-27",
        "resultDate": "2026-10-01",
        "taskId": "admission-2027-文科-1414"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "2026-09-06",
        "interviewDate": "2026-09-27",
        "resultDate": "2026-10-01",
        "taskId": "admission-2027-文科-1415"
      },
      {
        "faculty": "政治経済学部",
        "dept": "国際政治経済学科",
        "examDate": "2026-09-06",
        "interviewDate": "2026-09-27",
        "resultDate": "2026-10-01",
        "taskId": "admission-2027-文科-1416"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-09-18",
        "resultDate": "2026-10-01",
        "taskId": "admission-2027-文科-1417"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科教育学専攻教育学専修",
        "examDate": "",
        "interviewDate": "2026-09-25",
        "resultDate": "2026-10-22",
        "taskId": "admission-2027-文科-1418"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科教育学専攻生涯教育学専修",
        "examDate": "",
        "interviewDate": "2026-09-25",
        "resultDate": "2026-10-22",
        "taskId": "admission-2027-文科-1419"
      },
      {
        "faculty": "教育学部",
        "dept": "英語英文学科",
        "examDate": "",
        "interviewDate": "2026-09-25",
        "resultDate": "2026-10-22",
        "taskId": "admission-2027-文科-1420"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-10-03",
        "resultDate": "2026-10-15",
        "taskId": "admission-2027-文科-1421"
      },
      {
        "faculty": "社会科学部",
        "dept": "社会科学科",
        "examDate": "",
        "interviewDate": "2026-09-18",
        "resultDate": "2026-10-09",
        "taskId": "admission-2027-文科-1422"
      },
      {
        "faculty": "文化構想学部",
        "dept": "文化構想学科",
        "examDate": "",
        "interviewDate": "2026-09-16",
        "resultDate": "2026-09-25",
        "taskId": "admission-2027-文科-1423"
      },
      {
        "faculty": "文学部",
        "dept": "文学科",
        "examDate": "",
        "interviewDate": "2026-09-16",
        "resultDate": "2026-09-25",
        "taskId": "admission-2027-文科-1424"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間環境科学科",
        "examDate": "2026-09-12",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16",
        "taskId": "admission-2027-文科-1425"
      },
      {
        "faculty": "人間科学部",
        "dept": "健康福祉科学科",
        "examDate": "2026-09-12",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16",
        "taskId": "admission-2027-文科-1426"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間情報科学科",
        "examDate": "2026-09-12",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16",
        "taskId": "admission-2027-文科-1427"
      },
      {
        "faculty": "スポーツ科学部",
        "dept": "スポーツ科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "",
        "taskId": "admission-2027-文科-1428"
      }
    ]
  },
{
    "id": "2027_文科_明治大学_前期_0217",
    "university": "明治大学（前期）",
    "universityBase": "明治大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2026-08-25",
    "applicationEndOnline": "2026-09-01",
    "applicationStartDoc": "2026-08-25",
    "applicationEndDoc": "2026-09-01",
    "recruitmentYear": "2027年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "理工学部",
        "dept": "電気電子生命学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-文科-1429"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2025-12-11",
        "taskId": "admission-2027-文科-1430"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-03",
        "taskId": "admission-2027-文科-1431"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-11",
        "taskId": "admission-2027-文科-1432"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-11",
        "taskId": "admission-2027-文科-1433"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政策学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-11",
        "taskId": "admission-2027-文科-1434"
      },
      {
        "faculty": "文学部",
        "dept": "文学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-02",
        "taskId": "admission-2027-文科-1435"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-02",
        "taskId": "admission-2027-文科-1436"
      },
      {
        "faculty": "文学部",
        "dept": "心理社会学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-02",
        "taskId": "admission-2027-文科-1437"
      },
      {
        "faculty": "農学部",
        "dept": "食料環境政策学科",
        "examDate": "2026-11-28",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-18",
        "taskId": "admission-2027-文科-1438"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-22",
        "taskId": "admission-2027-文科-1439"
      },
      {
        "faculty": "経営学部",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-22",
        "taskId": "admission-2027-文科-1440"
      },
      {
        "faculty": "経営学部",
        "dept": "公共経営学科",
        "examDate": "",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-22",
        "taskId": "admission-2027-文科-1441"
      },
      {
        "faculty": "情報ｺﾐｭﾆｹｰｼｮﾝ学部",
        "dept": "情報ｺﾐｭﾆｹｰｼｮﾝ学科",
        "examDate": "2026-12-05",
        "interviewDate": "2025-12-05",
        "resultDate": "2025-12-15",
        "taskId": "admission-2027-文科-1442"
      },
      {
        "faculty": "国際日本学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "2026-12-19",
        "resultDate": "2026-12-24",
        "taskId": "admission-2027-文科-1443"
      }
    ]
  },
{
    "id": "2027_文科_明治大学_前期_国外在住者_0218",
    "university": "明治大学（前期）(国外在住者）",
    "universityBase": "明治大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2026-08-25",
    "applicationEndOnline": "2026-09-01",
    "applicationStartDoc": "2026-08-25",
    "applicationEndDoc": "2026-09-01",
    "recruitmentYear": "2027年度",
    "track": "文科",
    "faculties": [
      {
        "faculty": "国際日本学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-12-24",
        "taskId": "admission-2027-文科-1444"
      }
    ]
  },
{
    "id": "2027_理科_早稻田大学_0219",
    "university": "早稻田大学",
    "universityBase": "早稻田大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2026-06-01",
    "applicationEndOnline": "2026-06-18",
    "applicationStartDoc": "2026-06-01",
    "applicationEndDoc": "2026-06-18",
    "recruitmentYear": "2027年度",
    "track": "理科",
    "faculties": [
      {
        "faculty": "基幹理工学部",
        "dept": "学系1",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1445"
      },
      {
        "faculty": "基幹理工学部",
        "dept": "学系2",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1446"
      },
      {
        "faculty": "基幹理工学部",
        "dept": "学系4",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1447"
      },
      {
        "faculty": "創造理工学部",
        "dept": "建築学科",
        "examDate": "",
        "interviewDate": "2026-10-17",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1448"
      },
      {
        "faculty": "創造理工学部",
        "dept": "総合機械工学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1449"
      },
      {
        "faculty": "創造理工学部",
        "dept": "経営システム工学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1450"
      },
      {
        "faculty": "創造理工学部",
        "dept": "社会環境工学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1451"
      },
      {
        "faculty": "創造理工学部",
        "dept": "環境資源工学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1452"
      },
      {
        "faculty": "先進理工学部",
        "dept": "物理学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1453"
      },
      {
        "faculty": "先進理工学部",
        "dept": "応用物理学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1454"
      },
      {
        "faculty": "先進理工学部",
        "dept": "化学・生命化学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1455"
      },
      {
        "faculty": "先進理工学部",
        "dept": "応用化学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1456"
      },
      {
        "faculty": "先進理工学部",
        "dept": "生命医科学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1457"
      },
      {
        "faculty": "先進理工学部",
        "dept": "電気・情報生命工学科",
        "examDate": "",
        "interviewDate": "2026-09-28",
        "resultDate": "2026-10-26",
        "taskId": "admission-2027-理科-1458"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間環境科学科",
        "examDate": "2026-09-12",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16",
        "taskId": "admission-2027-理科-1459"
      },
      {
        "faculty": "人間科学部",
        "dept": "健康福祉科学科",
        "examDate": "2026-09-12",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16",
        "taskId": "admission-2027-理科-1460"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間情報科学科",
        "examDate": "2026-09-12",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16",
        "taskId": "admission-2027-理科-1461"
      }
    ]
  },
{
    "id": "2027_理科_明治大学_前期_0220",
    "university": "明治大学（前期）",
    "universityBase": "明治大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2026-08-25",
    "applicationEndOnline": "2026-09-01",
    "applicationStartDoc": "2026-08-25",
    "applicationEndDoc": "2026-09-01",
    "recruitmentYear": "2027年度",
    "track": "理科",
    "faculties": [
      {
        "faculty": "理工学部",
        "dept": "電気電子生命学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1462"
      },
      {
        "faculty": "理工学部",
        "dept": "機械工学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1463"
      },
      {
        "faculty": "理工学部",
        "dept": "機械情報工学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1464"
      },
      {
        "faculty": "理工学部",
        "dept": "建築学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1465"
      },
      {
        "faculty": "理工学部",
        "dept": "応用化学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1466"
      },
      {
        "faculty": "理工学部",
        "dept": "情報科学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1467"
      },
      {
        "faculty": "理工学部",
        "dept": "数学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1468"
      },
      {
        "faculty": "理工学部",
        "dept": "物理学科",
        "examDate": "2026-11-07",
        "interviewDate": "2026-11-07",
        "resultDate": "2026-11-17",
        "taskId": "admission-2027-理科-1469"
      },
      {
        "faculty": "総合数理学部",
        "dept": "現象数理学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-14",
        "taskId": "admission-2027-理科-1470"
      },
      {
        "faculty": "総合数理学部",
        "dept": "先端メディアサイエンス学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-14",
        "taskId": "admission-2027-理科-1471"
      },
      {
        "faculty": "総合数理学部",
        "dept": "ネットワークデザイン学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-14",
        "taskId": "admission-2027-理科-1472"
      },
      {
        "faculty": "農学部",
        "dept": "農学科",
        "examDate": "2026-11-28",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-18",
        "taskId": "admission-2027-理科-1473"
      },
      {
        "faculty": "農学部",
        "dept": "農芸化学科",
        "examDate": "2026-11-28",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-18",
        "taskId": "admission-2027-理科-1474"
      },
      {
        "faculty": "農学部",
        "dept": "生命科学科",
        "examDate": "2026-11-28",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-18",
        "taskId": "admission-2027-理科-1475"
      }
    ]
  }
];

export const admissionScheduleImportSummary = {
  source: '学生科用升学信息 Excel',
  importedAt: '2026-05-27',
  scope: '2026年度文科（早稻田大学、明治大学已替换为2027年度最新数据）；2027年度文科/理科早稻田大学与明治大学',
  totalTasks: 1475,
  totalEvents: 216,
};
