const STORE_URL =
  "https://chromewebstore.google.com/detail/traders-fastping/ikmmhbmbnjjhojkdlebjohbamcenanil";

const STEPS = [
  { num: "01", title: "사전 매칭", desc: "4,600개 이상의 전문 용어 사전으로 트레이딩 용어 즉시 변환" },
  { num: "02", title: "AI 번역", desc: "긴 문장은 Chrome 내장 번역기로 기기 안에서 처리 (v8.2.0부터)" },
  { num: "03", title: "오역 보정", desc: "자주 틀리는 트레이딩 용어를 자동 교정" },
];

const PAIRS = [
  { en: "Order Book",     ko: "호가창" },
  { en: "Bid / Ask",      ko: "매수 / 매도" },
  { en: "Funding Rate",   ko: "펀딩 비율" },
  { en: "Liquidation",    ko: "강제 청산" },
  { en: "Open Interest",  ko: "미결제 약정" },
  { en: "Isolated Margin",ko: "격리 마진" },
];

export default function InstallPage() {
  return (
    <div style={{
      fontFamily: "'Pretendard', 'Inter', -apple-system, sans-serif",
      background: "#1C1F26",
      color: "#E8ECF1",
      minHeight: "100vh",
      overflowX: "hidden",
      letterSpacing: "-0.2px",
    }}>
      <style>{`
        @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .ip-btn {
          display: inline-flex; align-items: center; gap: 10px;
          background: linear-gradient(135deg, #E53935, #C62828);
          color: #fff; font-weight: 700; font-size: 18px;
          padding: 18px 44px; border-radius: 12px;
          text-decoration: none; border: none; cursor: pointer;
          transition: all 0.3s ease; position: relative; overflow: hidden;
        }
        .ip-btn::after {
          content: ''; position: absolute; top: 0; left: -100%;
          width: 100%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transition: left 0.5s;
        }
        .ip-btn:hover::after { left: 100%; }
        .ip-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(229,57,53,0.35); }
        .ip-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px; padding: 28px;
          transition: all 0.3s ease;
        }
        .ip-card:hover { border-color: rgba(229,57,53,0.25); background: rgba(229,57,53,0.04); }
        .ip-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; letter-spacing: 3px;
          text-transform: uppercase; color: #E53935; opacity: 0.8;
        }
        @media (max-width: 768px) {
          .ip-hero-title { font-size: 2rem !important; }
          .ip-steps { grid-template-columns: 1fr !important; }
          .ip-pairs { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 32px", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(28,31,38,0.92)", backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <a href="/" style={{ textDecoration: "none", color: "#E8ECF1", fontWeight: 600, fontSize: 16 }}>
          Traders <span style={{ color: "#E53935" }}>Fastping</span>
        </a>
        <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="ip-btn"
          style={{ padding: "9px 22px", fontSize: 14 }}>
          확장 프로그램 설치
        </a>
      </nav>

      {/* HERO */}
      <section style={{
        paddingTop: 140, paddingBottom: 80,
        maxWidth: 860, margin: "0 auto", padding: "140px 24px 80px",
        textAlign: "center",
      }}>
        <div className="ip-tag" style={{ marginBottom: 20 }}>HYBRID ENGINE</div>

        <h1 className="ip-hero-title" style={{
          fontSize: "3.2rem", fontWeight: 800, lineHeight: 1.2,
          marginBottom: 16, letterSpacing: "-1px",
        }}>
          패스트핑 속도 최적화 +<br />
          <span style={{ color: "#E53935" }}>트레이딩 전문 번역</span>
        </h1>

        <p style={{
          fontSize: 18, color: "#9DA3B4", lineHeight: 1.7,
          maxWidth: 580, margin: "0 auto 40px",
        }}>
          해외 금융 플랫폼 화면 속도를 최적화하고, 4,600개 이상의 트레이딩 전문 용어 사전이
          정확한 번역을 적용합니다.
        </p>

        <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="ip-btn">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" fill="currentColor" opacity="0"/>
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            <path d="M8 12l4-4 4 4M12 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Chrome 확장 프로그램 설치
        </a>

        <div style={{ marginTop: 16, fontSize: 13, color: "#555C6E" }}>
          무료 · Chrome 브라우저 · 87개 거래소 지원
        </div>
      </section>

      {/* 번역 비교 */}
      <section style={{
        maxWidth: 900, margin: "0 auto", padding: "0 24px 80px",
      }}>
        <div style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: 20, padding: "40px 36px",
        }}>
          <div className="ip-tag" style={{ marginBottom: 16 }}>BEFORE → AFTER</div>
          <div className="ip-pairs" style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20,
          }}>
            {PAIRS.map(({ en, ko }) => (
              <div key={en} style={{
                display: "flex", flexDirection: "column", gap: 6,
                padding: "16px 20px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: 12,
                border: "1px solid rgba(255,255,255,0.06)",
              }}>
                <span style={{ fontSize: 13, color: "#555C6E", fontFamily: "'JetBrains Mono', monospace" }}>{en}</span>
                <span style={{ fontSize: 18, fontWeight: 700, color: "#E8ECF1" }}>{ko}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3단계 */}
      <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 80px" }}>
        <div className="ip-tag" style={{ marginBottom: 12, textAlign: "center" }}>TRANSLATOR PIPELINE</div>
        <h2 style={{ textAlign: "center", fontSize: "1.8rem", fontWeight: 700, marginBottom: 40 }}>
          3단계 번역 파이프라인
        </h2>
        <div className="ip-steps" style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
        }}>
          {STEPS.map(({ num, title, desc }) => (
            <div key={num} className="ip-card">
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: "#E53935", display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700,
                marginBottom: 16,
              }}>{num}</div>
              <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 8 }}>{title}</div>
              <div style={{ fontSize: 14, color: "#9DA3B4", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA 하단 */}
      <section style={{
        textAlign: "center", padding: "60px 24px 100px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}>
        <h2 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: 16 }}>
          확장 프로그램을 설치해 보세요
        </h2>
        <p style={{ color: "#9DA3B4", marginBottom: 36, fontSize: 16 }}>
          87개 거래소 지원 · 무료 Chrome 확장 프로그램
        </p>
        <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="ip-btn">
          Chrome 확장 프로그램 설치
        </a>
        <div style={{ marginTop: 48, fontSize: 13, color: "#3A3F4E" }}>
          © 2026 TradersFastping · <a href="/" style={{ color: "#555C6E", textDecoration: "none" }}>홈으로 돌아가기</a>
        </div>
      </section>
    </div>
  );
}
