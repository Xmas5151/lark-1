// 出愿准备清单 — Apple × Notion × Linear 浅色风格
// 独立页面，涵盖出愿全流程材料准备清单

import { useState } from "react";
import { CheckCircle2, Circle, ChevronDown, ChevronUp, AlertCircle, FileText, Clock, BookOpen, Globe, Camera, CreditCard, Mail } from "lucide-react";

interface CheckItem {
  id: string;
  text: string;
  note?: string;
  required: boolean;
  badge?: string;
}

interface CheckSection {
  id: string;
  phase: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
  color: string;
  softBg: string;
  items: CheckItem[];
}

const checkSections: CheckSection[] = [
  {
    id: "identity", phase: "01", title: "身份证明材料", subtitle: "护照 · 在留资格 · 照片",
    icon: Camera, color: "var(--red)", softBg: "var(--red-soft)",
    items: [
      { id: "passport", text: "护照复印件（个人信息页复印件）", required: true },
      { id: "photo", text: "证件照（3cm×4cm，白底，近6个月内拍摄）", note: "通常需要4～8张，建议多备", required: true },
      { id: "residence-card", text: "在留卡复印件（正反面）", required: true },
    ],
  },
  {
    id: "academic", phase: "02", title: "学历证明材料", subtitle: "成绩单 · 毕业证 · 在学证明",
    icon: BookOpen, color: "var(--blue)", softBg: "var(--blue-soft)",
    items: [
      { id: "diploma", text: "高中毕业证明（原件）", note: "三个月内开具，日文或英文版，必须为盖章原件，每个学校提交一份。", required: true },
      { id: "transcript", text: "高中成绩证明（原件，全三年）", note: "三个月内开具，日文或英文版，必须为盖章原件，每个学校提交一份。", required: true },
      { id: "enrollment-cert", text: "学信网英文版证明", required: false, badge: "少部分学校要求" },
      { id: "language-school-cert", text: "日本语学校在学/出勤率成绩证明（语校就读者）", required: false, badge: "大部分校要求" },
      { id: "prev-uni-transcript", text: "高中毕业证书复印件", required: false, badge: "少部分学校要求" },
    ],
  },
  {
    id: "language", phase: "03", title: "语言成绩证明", subtitle: "EJU · JLPT · 英语成绩",
    icon: Globe, color: "#16A34A", softBg: "#F0FDF4",
    items: [
      { id: "eju-score", text: "EJU 成绩通知书（原件PDF）", note: "通常使用最近1～2年内的成绩，部分校指定回次", required: true },
      { id: "jlpt-cert", text: "JLPT 合格证书（N1或N2）", note: "部分校要求N1，多数接受N2；与EJU并用", required: false },
      { id: "toefl", text: "TOEFL/IELTS/TOEIC 成绩", note: "需提前一个月准备直送手续。", required: false },
    ],
  },
  {
    id: "essay", phase: "04", title: "志望理由书", subtitle: "志望理由書",
    icon: FileText, color: "#7C3AED", softBg: "#F5F3FF",
    items: [
      { id: "statement", text: "志望理由书（志望理由書）", note: "通常600～800字日文，需反复修改，提前准备。", required: true },
    ],
  },
  {
    id: "finance", phase: "05", title: "经济能力证明", subtitle: "存款证明 · 保证人材料",
    icon: CreditCard, color: "#D97706", softBg: "#FFFBEB",
    items: [
      { id: "bank-statement", text: "銀行存款证明（通常要求300万日元以上等值）", note: "需为近3个月内开具，盖銀行公章，日文或英文版。", required: false, badge: "少部分学校要求" },
      { id: "guarantor-cert", text: "经费支付者证明书", note: "父母或监护人的手写资料。", required: false, badge: "少部分学校要求" },
      { id: "guarantor-bank", text: "保证人银行存款证明", note: "需为近3个月内开具，盖银行公章，日文或英文版。", required: false, badge: "少部分校要求" },
      { id: "remittance-record", text: "汇款记录", note: "海外送金记录等。", required: false, badge: "少部分校要求" },
    ],
  },
  {
    id: "application", phase: "06", title: "出愿手续材料", subtitle: "出愿书类 · 检定料 · 封筒",
    icon: Mail, color: "var(--blue)", softBg: "var(--blue-soft)",
    items: [
      { id: "application-form", text: "入学志愿书（入学願書）", note: "从各校官网下载或邮购，需用黑色钢笔或原子笔填写", required: true },
      { id: "exam-fee", text: "上述1-5项提到的材料", required: true },
      { id: "application-fee", text: "报名费支付（検定料）", note: "通常为20,000～35,000日元，支付方式因校而异，请提前确认各校要求并保留支付凭证。", required: true },
      { id: "envelope", text: "出愿用大封筒（A4尺寸，书留·速达）", note: "建议使用书留（挂号）方式寄送，保留收据", required: true },
      { id: "checklist-copy", text: "出愿书类一览表（チェックリスト，逐项确认后附入）", required: true },
      { id: "recommendation", text: "推荐信（推薦状）", note: "需由高中或语校老师开具。", required: false, badge: "少部分校要求" },
    ],
  },
  {
    id: "exam-day", phase: "07", title: "考试当日准备", subtitle: "准考证 · 文具 · 注意事项",
    icon: Clock, color: "#16A34A", softBg: "#F0FDF4",
    items: [
      { id: "admit-card", text: "受験票（准考证）", note: "打印后检查姓名、考场、考试科目是否正确", required: true },
      { id: "id-for-exam", text: "护照，在留卡原件（考试当日身份证明）", required: true },
      { id: "pencil", text: "HB铅笔（多支）+ 橡皮 + 铅笔刀", note: "EJU答题卡需用铅笔填涂", required: true },
      { id: "pen", text: "黑色圆珠笔", required: true },
      { id: "watch", text: "手表", required: true },
      { id: "exam-venue", text: "考场地址确认 + 交通路线规划", note: "建议提前一天实地踩点", required: true },
      { id: "health", text: "调整作息，考前一周保证充足睡眠", required: true },
    ],
  },
];

function ProgressBar({ checked, total, color }: { checked: number; total: number; color: string }) {
  const pct = total === 0 ? 0 : Math.round((checked / total) * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs" style={{ color: "var(--gray-400)", fontFamily: "'IBM Plex Mono', monospace" }}>
          {checked} / {total} 项
        </span>
        <span className="text-xs font-bold" style={{ color, fontFamily: "'IBM Plex Mono', monospace" }}>
          {pct}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--gray-100)" }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: pct === 100 ? "#16A34A" : color }}
        />
      </div>
    </div>
  );
}

export default function Checklist() {
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<Set<string>>(new Set(checkSections.map((s) => s.id)));

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleSection = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const allItems = checkSections.flatMap((s) => s.items);
  const totalCount = allItems.length;
  const checkedCount = allItems.filter((i) => checked.has(i.id)).length;
  const totalPct = totalCount === 0 ? 0 : Math.round((checkedCount / totalCount) * 100);

  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>

      {/* ── 浅色页头 ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "var(--red-soft)" }}
            >
              <FileText className="w-5 h-5" style={{ color: "var(--red)" }} />
            </div>
            <div className="flex-1">
              <div className="section-number mb-1">CHECKLIST · 出愿准备</div>
              <h1 className="font-bold mb-1.5" style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", color: "var(--gray-900)" }}>
                出愿准备清单
              </h1>
              <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                涵盖身份证明、学历材料、语言成绩、志望理由书、经济证明、出愿手续及考试当日共 7 个阶段，{totalCount} 项准备事项。
              </p>
            </div>
          </div>

          {/* 总进度卡 */}
          <div
            className="mt-6 p-4 rounded-xl"
            style={{ background: "var(--gray-50)", border: "1px solid var(--gray-200)" }}
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold" style={{ color: "var(--gray-500)" }}>总体完成进度</p>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  background: totalPct === 100 ? "#F0FDF4" : "var(--blue-soft)",
                  color: totalPct === 100 ? "#16A34A" : "var(--blue)",
                }}
              >
                {totalPct === 100 ? "全部完成 ✓" : `${checkedCount} / ${totalCount}`}
              </span>
            </div>
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--gray-200)" }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${totalPct}%`,
                  background: totalPct === 100 ? "#16A34A" : "linear-gradient(90deg, var(--red), var(--blue))",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ── 提示横幅 ── */}
      <div className="max-w-4xl mx-auto px-6 pt-5">
        <div
          className="flex items-start gap-3 p-4 rounded-xl"
          style={{ background: "rgba(0,82,204,0.04)", border: "1px solid rgba(0,82,204,0.12)" }}
        >
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--blue)" }} />
          <p className="text-xs leading-relaxed" style={{ color: "var(--gray-600)" }}>
            <strong style={{ color: "var(--gray-900)" }}>使用说明：</strong>
            点击各项目可标记为已完成。各校要求有所不同，<strong>标注"部分校要求"的项目请以各校募集要项为准</strong>。
            建议在收到募集要项后，逐项核对并补充院校特有要求。本清单进度仅保存在当前浏览器，刷新后重置。
          </p>
        </div>
      </div>

      {/* ── 各阶段清单 ── */}
      <div className="max-w-4xl mx-auto px-6 py-5 space-y-3">
        {checkSections.map((section) => {
          const sectionChecked = section.items.filter((i) => checked.has(i.id)).length;
          const isExpanded = expanded.has(section.id);
          const isComplete = sectionChecked === section.items.length;
          const Icon = section.icon;

          return (
            <div
              key={section.id}
              className="rounded-xl overflow-hidden"
              style={{
                background: "var(--white)",
                border: `1px solid ${isComplete ? "#BBF7D0" : "var(--gray-200)"}`,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              {/* 区块标题 */}
              <button
                className="w-full flex items-center gap-4 px-5 py-4 text-left transition-colors duration-150"
                style={{ background: isComplete ? "#F0FDF4" : "var(--white)" }}
                onClick={() => toggleSection(section.id)}
              >
                {/* 阶段编号 */}
                <span
                  className="text-xs font-bold flex-shrink-0"
                  style={{ color: section.color, fontFamily: "'IBM Plex Mono', monospace", minWidth: "2rem" }}
                >
                  {section.phase}.
                </span>

                {/* 图标 */}
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: section.softBg }}
                >
                  <Icon className="w-4 h-4" style={{ color: section.color }} />
                </div>

                {/* 标题 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    <span className="font-semibold text-sm" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
                      {section.title}
                    </span>
                    <span className="text-xs" style={{ color: "var(--gray-400)" }}>{section.subtitle}</span>
                    {isComplete && (
                      <span
                        className="text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: "#BBF7D0", color: "#16A34A" }}
                      >
                        已完成 ✓
                      </span>
                    )}
                  </div>
                  <ProgressBar checked={sectionChecked} total={section.items.length} color={section.color} />
                </div>

                {/* 展开/收起 */}
                <div className="flex-shrink-0" style={{ color: "var(--gray-400)" }}>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* 清单项目 */}
              {isExpanded && (
                <div style={{ borderTop: "1px solid var(--gray-100)" }}>
                  {section.items.map((item, idx) => {
                    const isDone = checked.has(item.id);
                    const badgeText = item.badge ? item.badge : !item.required ? "部分校要求" : null;

                    return (
                      <button
                        key={item.id}
                        className="w-full flex items-start gap-3 px-5 py-3.5 text-left transition-colors duration-100"
                        style={{
                          background: isDone ? "#F0FDF4" : "var(--white)",
                          borderBottom: idx < section.items.length - 1 ? "1px solid var(--gray-100)" : "none",
                        }}
                        onClick={() => toggle(item.id)}
                      >
                        {/* 勾选图标 */}
                        <div className="flex-shrink-0 mt-0.5">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4" style={{ color: "#16A34A" }} />
                          ) : (
                            <Circle className="w-4 h-4" style={{ color: "var(--gray-300)" }} />
                          )}
                        </div>

                        {/* 内容 */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className="text-sm"
                              style={{
                                color: isDone ? "#16A34A" : "var(--gray-800)",
                                textDecoration: isDone ? "line-through" : "none",
                                fontWeight: item.required ? 500 : 400,
                              }}
                            >
                              {item.text}
                            </span>
                            {badgeText && (
                              <span
                                className="text-xs px-1.5 py-0.5 rounded-full flex-shrink-0"
                                style={{
                                  color: "var(--gray-500)",
                                  border: "1px solid var(--gray-200)",
                                  background: "var(--gray-50)",
                                }}
                              >
                                {badgeText}
                              </span>
                            )}
                          </div>
                          {item.note && (
                            <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "var(--gray-400)" }}>
                              {item.note}
                            </p>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ── 底部提示 ── */}
      <div className="max-w-4xl mx-auto px-6 pb-12">
        <div
          className="p-5 rounded-xl"
          style={{ background: "var(--white)", border: "1px solid var(--gray-200)" }}
        >
          <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red), var(--blue))", borderRadius: "2px", marginBottom: "16px" }} />
          <p className="text-xs font-semibold mb-3 tracking-wider" style={{ color: "var(--gray-400)", fontFamily: "'IBM Plex Mono', monospace" }}>
            IMPORTANT NOTES
          </p>
          <ul className="space-y-2">
            {[
              "各校募集要项为最终依据，本清单仅供参考，请务必以各校官方公告为准。",
              "翻译件通常需要由具备资质的翻译机构出具，部分校要求公证翻译（認証翻訳）。",
              "出愿材料建议全部复印留底，并按院校分类整理，避免混淆。",
              "书留（挂号）寄送出愿材料，保留投函收据直至合格发表。",
              "2027年度募集要项将于2026年7月起陆续发布，请关注各校官网更新。",
            ].map((note, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  className="flex-shrink-0 text-xs mt-0.5 font-semibold"
                  style={{ color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}
                >
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <span className="text-xs leading-relaxed" style={{ color: "var(--gray-600)" }}>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
