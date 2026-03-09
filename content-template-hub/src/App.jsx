import { useState } from "react";

const templates = {
  sns: {
    instagram: [
      {
        id: "ig-brand-story",
        name: "브랜드 스토리",
        emoji: "✨",
        hook: "[강렬한 한 문장으로 시작 — 공감, 질문, 또는 놀라운 사실]",
        body: `💡 [브랜드/제품이 해결하는 문제]\n\n우리가 [브랜드명]을 만든 이유는 단 하나예요.\n→ [핵심 가치 또는 미션 한 줄]\n\n[구체적인 스토리 또는 비하인드 씬 2~3문장]\n\n오늘도 [타겟 고객]의 하루를 응원합니다 🙌`,
        cta: "👇 여러분은 [관련 주제]에 대해 어떻게 생각하시나요? 댓글로 알려주세요!",
        hashtags: "#브랜드명 #브랜드스토리 #[업종키워드] #[타겟키워드] #비하인드",
        tips: ["첫 줄이 전부입니다 — 3초 안에 멈추게 만드세요", "스토리는 감정을 먼저, 정보는 나중에", "해시태그는 5~10개가 최적"],
      },
      {
        id: "ig-product-launch",
        name: "신제품 론칭",
        emoji: "🚀",
        hook: "드디어 공개합니다. [제품명]이 여기 있습니다 👀",
        body: `[제품명]을 소개합니다 🎉\n\n✅ [핵심 기능 1]\n✅ [핵심 기능 2]\n✅ [핵심 기능 3]\n\n[고객의 문제] 때문에 고민하셨나요?\n이제 [제품명]이 해결해 드립니다.\n\n👉 출시 기념 [혜택/할인] 놓치지 마세요!`,
        cta: "링크는 바이오에 있어요 🔗 저장해두고 친구에게도 공유해주세요!",
        hashtags: "#신제품 #[제품명] #[브랜드명] #출시 #[업종]",
        tips: ["숫자와 이모지로 스캔하기 쉽게", "혜택을 명확하게 — 모호함은 금지", "저장 유도 CTA가 도달률 높임"],
      },
      {
        id: "ig-tips",
        name: "팁 / 교육 콘텐츠",
        emoji: "📚",
        hook: "[숫자]가지 [타겟이 원하는 결과] 방법 (저장 필수 📌)",
        body: `[업종/분야] 전문가가 알려드립니다 👇\n\n1️⃣ [팁 1 — 구체적이고 실행 가능하게]\n2️⃣ [팁 2 — 짧고 임팩트 있게]\n3️⃣ [팁 3 — 가장 강력한 팁은 마지막에]\n\n💬 이 중에서 가장 놀라운 팁은 몇 번인가요?`,
        cta: "나중에 다시 보고 싶다면 저장 버튼을 눌러주세요 🔖",
        hashtags: "#[분야]팁 #[분야]노하우 #[브랜드명] #꿀팁 #[타겟키워드]",
        tips: ["홀수 숫자(3, 5, 7)가 짝수보다 클릭률 높음", "저장 유도는 알고리즘에 매우 유리", "마지막 팁을 가장 강력하게"],
      },
    ],
    linkedin: [
      {
        id: "li-thought-leader",
        name: "전문가 인사이트",
        emoji: "💼",
        hook: "[업계의 통념]에 대해 모두가 틀렸습니다.\n\n(제가 [N]년간 직접 겪은 이야기입니다)",
        body: `[충격적이거나 반직관적인 사실]\n\n많은 분들이 [잘못된 믿음]이라고 생각하지만,\n실제로는 [진실]입니다.\n\n제가 [경험/사례]를 통해 배운 것:\n\n→ [인사이트 1]\n→ [인사이트 2]\n→ [인사이트 3]\n\n[결론 — 독자에게 행동 변화를 촉구하는 메시지]`,
        cta: "여러분은 어떻게 생각하시나요? 댓글로 의견 나눠주세요. 팔로우하시면 매주 [분야] 인사이트를 공유해 드립니다.",
        hashtags: "#[업종] #리더십 #[전문분야] #비즈니스인사이트 #브랜드명",
        tips: ["첫 줄 다음에 '더 보기'를 유도하는 클리프행어 필수", "개인 경험 = 신뢰도", "링크드인은 긴 글이 유리 (1,300자 이상)"],
      },
      {
        id: "li-case-study",
        name: "성과 / 케이스 스터디",
        emoji: "📊",
        hook: "[기간] 만에 [구체적 수치] 달성한 방법",
        body: `문제: [고객/우리가 직면한 구체적 문제]\n\n우리의 접근법:\n1. [전략 1]\n2. [전략 2]\n3. [전략 3]\n\n결과:\n📈 [수치 결과 1]\n📈 [수치 결과 2]\n📈 [수치 결과 3]\n\n핵심 교훈: [단 하나의 가장 중요한 인사이트]`,
        cta: "비슷한 고민을 하고 계신다면 DM 주세요. 기꺼이 도움드리겠습니다.",
        hashtags: "#성과 #케이스스터디 #[업종] #마케팅 #브랜드명",
        tips: ["구체적 숫자가 없으면 신뢰도 0", "Before/After 구조가 가장 강력", "DM CTA는 B2B에서 리드 생성에 효과적"],
      },
    ],
  },
  youtube: [
    {
      id: "yt-how-to",
      name: "하우투 / 튜토리얼",
      emoji: "🎬",
      duration: "5~10분",
      sections: [
        { label: "훅 (0~15초)", content: '"[영상에서 얻을 결과]를 원하신다면, 이 영상 끝까지 보셔야 합니다."\n[왜 이 영상이 중요한지 — 시청자의 고통 포인트 언급]' },
        { label: "소개 (15~45초)", content: "안녕하세요, [채널명]의 [이름]입니다.\n오늘은 [주제]에 대해 [N]가지 방법을 알려드릴게요.\n[신뢰도 구축 — 경험, 자격, 사례]" },
        { label: "본론", content: "📍 [섹션 1 제목]\n[핵심 내용 + 예시]\n\n📍 [섹션 2 제목]\n[핵심 내용 + 예시]\n\n📍 [섹션 3 제목]\n[핵심 내용 + 예시]" },
        { label: "중간 CTA (영상 30% 지점)", content: '"잠깐, 아직 구독 안 하셨다면 지금 구독 버튼 눌러주세요. 매주 [주제] 관련 영상을 올리고 있어요!"' },
        { label: "마무리 & 최종 CTA", content: "오늘 배운 것을 정리하면:\n✅ [핵심 포인트 1]\n✅ [핵심 포인트 2]\n✅ [핵심 포인트 3]\n\n\"다음 영상에서는 [티저]를 다룰 예정이에요. 놓치지 마세요!\"\n\"이 영상이 도움이 됐다면 좋아요와 댓글 부탁드립니다 🙏\"" },
      ],
      tips: ["첫 15초에 핵심 약속을 반드시 언급", "B-roll과 텍스트 오버레이로 시청 유지율 ↑", "썸네일 키워드와 제목 키워드 일치시키기"],
    },
    {
      id: "yt-brand-story",
      name: "브랜드 스토리텔링",
      emoji: "🎭",
      duration: "3~7분",
      sections: [
        { label: "훅 (0~20초)", content: '"[브랜드 창업 계기가 된 극적인 순간이나 문제]"\n시청자의 공감을 즉시 끌어내는 장면으로 시작' },
        { label: "문제 제시", content: "[타겟 고객이 겪는 구체적인 고통]\n\"저도 똑같이 [문제]로 힘들었습니다.\"\n[감정적 연결 — 숫자보다 스토리]" },
        { label: "전환점 / 해결책", content: "그러다 [전환점이 된 사건/아이디어]를 발견했습니다.\n[브랜드/제품이 탄생한 순간]\n[핵심 가치와 미션]" },
        { label: "증명 / 사회적 증거", content: "[고객 후기, 수치, 사례]\n\"[고객명]님은 [결과]를 경험하셨어요.\"\n[비포/애프터 스토리]" },
        { label: "마무리 CTA", content: "\"여러분도 [결과]를 원하신다면...\"\n[명확한 다음 단계 — 링크, 상품, 뉴스레터 등]\n구독 & 알림 설정 요청" },
      ],
      tips: ["감정 > 정보 순서로 구성", "실제 고객 목소리를 영상에 포함", "엔딩 화면에 관련 영상 링크 필수"],
    },
    {
      id: "yt-product-review",
      name: "제품 소개 / 리뷰",
      emoji: "🛍️",
      duration: "5~12분",
      sections: [
        { label: "훅", content: '"[제품명], 정말 살 가치가 있을까요?"\n또는 "[충격적인 결과/발견]을 직접 테스트해봤습니다."' },
        { label: "제품 개요", content: "[제품명] 소개\n✅ 가격: [가격]\n✅ 대상: [타겟]\n✅ 핵심 기능: [기능 요약]" },
        { label: "심층 리뷰", content: "👍 장점:\n[장점 1 — 구체적 경험]\n[장점 2]\n\n👎 단점:\n[단점 1 — 솔직하게]\n[단점 2]\n\n📊 [카테고리별 점수 또는 비교]" },
        { label: "실사용 데모", content: "[실제 사용 장면 또는 결과 보여주기]\n[Before/After 비교]\n[타 제품과 비교 (선택)]" },
        { label: "최종 평가 & CTA", content: '"[N]점/10점"\n이런 분께 추천: [타겟]\n이런 분께 비추천: [예외]\n\n"구매 링크는 댓글 고정 또는 바이오에 있어요!"' },
      ],
      tips: ["단점도 솔직하게 — 신뢰도가 구매 전환율 높임", "타임스탬프로 챕터 구분 필수", "댓글 고정으로 구매 링크 노출"],
    },
  ],
};

const S = {
  page: { minHeight: "100vh", background: "linear-gradient(135deg, #0f0c29, #1a1a3e, #0f2027)", fontFamily: "'Georgia', serif", color: "#e8e0d5", paddingBottom: 60 },
  topBar: { background: "linear-gradient(90deg, #ff6b35, #f7931e, #ffcd3c)", padding: "3px 0" },
  header: { padding: "48px 24px 32px", textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  eyebrow: { fontSize: 13, letterSpacing: 4, color: "#f7931e", marginBottom: 12, fontFamily: "monospace", textTransform: "uppercase" },
  title: { fontSize: "clamp(28px,5vw,48px)", fontWeight: 700, margin: "0 0 12px", background: "linear-gradient(90deg,#fff,#ffcd3c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.2 },
  subtitle: { color: "rgba(232,224,213,0.6)", fontSize: 16, margin: 0 },
  inner: { maxWidth: 900, margin: "0 auto", padding: "32px 24px 0" },
  card: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: 32, backdropFilter: "blur(10px)" },
};

function CopyButton({ text, id, copied, onCopy, color = "#ff6b35", borderColor = "rgba(255,107,53,0.4)" }) {
  return (
    <button onClick={() => onCopy(text, id)} style={{ background: "none", border: `1px solid ${borderColor}`, color, padding: "4px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit", transition: "all 0.2s" }}>
      {copied === id ? "✓ 복사됨" : "복사"}
    </button>
  );
}

function FieldBlock({ labelText, content, copyId, copied, onCopy, accentColor = "#ff6b35", bgColor = "rgba(255,107,53,0.08)", borderColor = "rgba(255,107,53,0.2)", copyBorderColor = "rgba(255,107,53,0.4)" }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <span style={{ fontSize: 12, letterSpacing: 2, color: accentColor, textTransform: "uppercase", fontFamily: "monospace" }}>{labelText}</span>
        <CopyButton text={content} id={copyId} copied={copied} onCopy={onCopy} color={accentColor} borderColor={copyBorderColor} />
      </div>
      <div style={{ background: bgColor, border: `1px solid ${borderColor}`, borderRadius: 10, padding: 16, fontSize: 15, lineHeight: 1.9, whiteSpace: "pre-wrap" }}>{content}</div>
    </div>
  );
}

function TipChecklist({ tips, templateId, checked, onToggle }) {
  return (
    <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24 }}>
      <div style={{ fontSize: 12, letterSpacing: 2, color: "rgba(232,224,213,0.4)", textTransform: "uppercase", fontFamily: "monospace", marginBottom: 14 }}>✦ 체크리스트</div>
      {tips.map((tip, i) => {
        const key = `${templateId}-${i}`;
        return (
          <div key={key} onClick={() => onToggle(key)} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "10px 0", cursor: "pointer", borderBottom: i < tips.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
            <div style={{ width: 20, height: 20, borderRadius: 4, border: checked[key] ? "none" : "2px solid rgba(255,255,255,0.2)", background: checked[key] ? "linear-gradient(90deg,#ff6b35,#f7931e)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2, transition: "all 0.2s" }}>
              {checked[key] && <span style={{ fontSize: 12, color: "#fff" }}>✓</span>}
            </div>
            <span style={{ fontSize: 14, lineHeight: 1.6, color: checked[key] ? "rgba(232,224,213,0.35)" : "rgba(232,224,213,0.75)", textDecoration: checked[key] ? "line-through" : "none", transition: "all 0.2s" }}>{tip}</span>
          </div>
        );
      })}
    </div>
  );
}

function TabBtn({ active, onClick, children }) {
  return (
    <button onClick={onClick} style={{ padding: "12px 28px", borderRadius: 50, border: active ? "none" : "1px solid rgba(255,255,255,0.15)", background: active ? "linear-gradient(90deg,#ff6b35,#f7931e)" : "rgba(255,255,255,0.04)", color: "#fff", fontSize: 15, fontWeight: active ? 700 : 400, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>
      {children}
    </button>
  );
}

function PillBtn({ active, onClick, children, activeColor = "#ff6b35", activeBg = "rgba(255,107,53,0.15)", activeBorder = "#ff6b35" }) {
  return (
    <button onClick={onClick} style={{ padding: "10px 18px", borderRadius: 10, border: active ? `2px solid ${activeBorder}` : "1px solid rgba(255,255,255,0.1)", background: active ? activeBg : "rgba(255,255,255,0.03)", color: active ? activeColor : "rgba(232,224,213,0.7)", fontSize: 14, cursor: "pointer", fontWeight: active ? 600 : 400, fontFamily: "inherit", transition: "all 0.2s" }}>
      {children}
    </button>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("sns");
  const [activePlatform, setActivePlatform] = useState("instagram");
  const [activeTemplate, setActiveTemplate] = useState(0);
  const [copied, setCopied] = useState(null);
  const [activeYT, setActiveYT] = useState(0);
  const [expandedSection, setExpandedSection] = useState(null);
  const [checkedTips, setCheckedTips] = useState({});

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };
  const toggleTip = (key) => setCheckedTips(p => ({ ...p, [key]: !p[key] }));

  const snsList = templates.sns[activePlatform];
  const sns = snsList[activeTemplate];
  const yt = templates.youtube[activeYT];

  const isIG = activePlatform === "instagram";
  const accent = isIG ? "#ff6b35" : "#1A8FD1";
  const accentBg = isIG ? "rgba(255,107,53,0.08)" : "rgba(26,143,209,0.08)";
  const accentBorder = isIG ? "rgba(255,107,53,0.2)" : "rgba(26,143,209,0.2)";
  const accentCopyBorder = isIG ? "rgba(255,107,53,0.4)" : "rgba(26,143,209,0.4)";

  return (
    <div style={S.page}>
      <div style={S.topBar} />
      <div style={S.header}>
        <div style={S.eyebrow}>Content Template Hub</div>
        <h1 style={S.title}>브랜드 콘텐츠 템플릿 Kit</h1>
        <p style={S.subtitle}>SNS · 유튜브 · 브랜드 마케팅 전용</p>
      </div>

      {/* Tab Nav */}
      <div style={{ display: "flex", justifyContent: "center", gap: 12, padding: "32px 24px 0" }}>
        <TabBtn active={activeTab === "sns"} onClick={() => setActiveTab("sns")}>📱 SNS 포스트</TabBtn>
        <TabBtn active={activeTab === "youtube"} onClick={() => setActiveTab("youtube")}>🎬 유튜브 스크립트</TabBtn>
      </div>

      <div style={S.inner}>
        {/* ── SNS TAB ── */}
        {activeTab === "sns" && (
          <div>
            {/* Platform */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              {[{ id: "instagram", label: "📸 인스타그램" }, { id: "linkedin", label: "💼 링크드인" }].map(p => (
                <button key={p.id} onClick={() => { setActivePlatform(p.id); setActiveTemplate(0); }} style={{ padding: "8px 20px", borderRadius: 8, border: activePlatform === p.id ? "2px solid #ffcd3c" : "1px solid rgba(255,255,255,0.1)", background: activePlatform === p.id ? "rgba(255,205,60,0.1)" : "rgba(255,255,255,0.03)", color: activePlatform === p.id ? "#ffcd3c" : "rgba(232,224,213,0.6)", fontSize: 14, cursor: "pointer", fontWeight: activePlatform === p.id ? 600 : 400, fontFamily: "inherit", transition: "all 0.2s" }}>
                  {p.label}
                </button>
              ))}
            </div>
            {/* Templates */}
            <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
              {snsList.map((t, i) => (
                <PillBtn key={t.id} active={activeTemplate === i} onClick={() => setActiveTemplate(i)} activeColor={accent} activeBg={isIG ? "rgba(255,107,53,0.15)" : "rgba(26,143,209,0.15)"} activeBorder={accent}>
                  {t.emoji} {t.name}
                </PillBtn>
              ))}
            </div>

            <div style={S.card}>
              <div style={{ marginBottom: 24 }}>
                <span style={{ fontSize: 28 }}>{sns.emoji}</span>
                <span style={{ fontSize: 20, fontWeight: 700, marginLeft: 12 }}>{sns.name} 템플릿</span>
              </div>
              <FieldBlock labelText="훅 (첫 문장)" content={sns.hook} copyId="hook" copied={copied} onCopy={handleCopy} accentColor={accent} bgColor={accentBg} borderColor={accentBorder} copyBorderColor={accentCopyBorder} />
              <FieldBlock labelText="본문" content={sns.body} copyId="body" copied={copied} onCopy={handleCopy} accentColor="#f7931e" bgColor="rgba(247,147,30,0.06)" borderColor="rgba(247,147,30,0.15)" copyBorderColor="rgba(247,147,30,0.4)" />
              <FieldBlock labelText="CTA" content={sns.cta} copyId="cta" copied={copied} onCopy={handleCopy} accentColor="#ffcd3c" bgColor="rgba(255,205,60,0.06)" borderColor="rgba(255,205,60,0.15)" copyBorderColor="rgba(255,205,60,0.4)" />
              <FieldBlock labelText="해시태그" content={sns.hashtags} copyId="hash" copied={copied} onCopy={handleCopy} accentColor="rgba(232,224,213,0.5)" bgColor="rgba(255,255,255,0.03)" borderColor="rgba(255,255,255,0.08)" copyBorderColor="rgba(255,255,255,0.15)" />
              <TipChecklist tips={sns.tips} templateId={sns.id} checked={checkedTips} onToggle={toggleTip} />
            </div>
          </div>
        )}

        {/* ── YOUTUBE TAB ── */}
        {activeTab === "youtube" && (
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
              {templates.youtube.map((t, i) => (
                <PillBtn key={t.id} active={activeYT === i} onClick={() => { setActiveYT(i); setExpandedSection(null); }}>
                  {t.emoji} {t.name}
                </PillBtn>
              ))}
            </div>

            <div style={S.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
                <div>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{yt.emoji}</div>
                  <div style={{ fontSize: 20, fontWeight: 700 }}>{yt.name}</div>
                </div>
                <div style={{ background: "rgba(255,205,60,0.1)", border: "1px solid rgba(255,205,60,0.3)", borderRadius: 8, padding: "8px 16px", fontSize: 13, color: "#ffcd3c", fontFamily: "monospace" }}>
                  ⏱ {yt.duration}
                </div>
              </div>

              {yt.sections.map((sec, i) => (
                <div key={i} style={{ marginBottom: 10 }}>
                  <button onClick={() => setExpandedSection(expandedSection === i ? null : i)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", background: expandedSection === i ? "rgba(255,107,53,0.12)" : "rgba(255,255,255,0.04)", border: expandedSection === i ? "1px solid rgba(255,107,53,0.3)" : "1px solid rgba(255,255,255,0.08)", borderRadius: expandedSection === i ? "10px 10px 0 0" : 10, cursor: "pointer", color: expandedSection === i ? "#ff6b35" : "rgba(232,224,213,0.8)", fontFamily: "inherit", fontSize: 15, fontWeight: 600, textAlign: "left", transition: "all 0.2s" }}>
                    <span>{sec.label}</span>
                    <span style={{ fontSize: 18, transform: expandedSection === i ? "rotate(90deg)" : "none", transition: "transform 0.2s" }}>›</span>
                  </button>
                  {expandedSection === i && (
                    <div style={{ background: "rgba(255,107,53,0.05)", border: "1px solid rgba(255,107,53,0.3)", borderTop: "none", borderRadius: "0 0 10px 10px", padding: 18 }}>
                      <div style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 1.8, color: "rgba(232,224,213,0.85)", marginBottom: 12 }}>{sec.content}</div>
                      <button onClick={() => handleCopy(sec.content, `yt-${i}`)} style={{ background: "none", border: "1px solid rgba(255,107,53,0.4)", color: "#ff6b35", padding: "6px 16px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "inherit" }}>
                        {copied === `yt-${i}` ? "✓ 복사됨" : "이 섹션 복사"}
                      </button>
                    </div>
                  )}
                </div>
              ))}

              <TipChecklist tips={yt.tips} templateId={yt.id} checked={checkedTips} onToggle={toggleTip} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
