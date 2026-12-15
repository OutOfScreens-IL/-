import { useState } from "react";
import { Link } from "react-router";
import {
  CORAL, YELLOW, GREEN, BLUE, BLACK, WHITE, PAGE_BG, MUTED, BORDER,
  useViewport, icons,
} from "../shared";

export default function Home() {
  const vw = useViewport();
  const isMobile = vw < 768;
  const isTablet = vw < 1024;
  const W = { maxWidth: 1200, margin: "0 auto", padding: isMobile ? "0 20px" : "0 48px" } as const;

  const [activeMedia, setActiveMedia] = useState<"reshet13" | "galatz" | null>(null);

  return (
    <>
      {/* ══ HERO ══ */}
      <section
        className="hero-split"
        style={{
          backgroundColor: YELLOW,
          minHeight: isMobile ? "auto" : "calc(93vh - 68px)",
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr" : "44% 56%",
          position: "relative",
          overflow: "hidden",
        }}>

        {/* Text */}
        <div style={{
          display: "flex", flexDirection: "column", justifyContent: "center",
          padding: isMobile ? "56px 24px 52px" : isTablet ? "72px 40px 72px 28px" : "80px 56px 80px 36px",
          position: "relative", zIndex: 1,
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: "rgba(12,12,12,0.3)", letterSpacing: "0.08em", marginBottom: 20 }}>
            בס״ד
          </div>
          <div style={{
            display: "inline-flex", alignItems: "center", alignSelf: "flex-start",
            backgroundColor: "rgba(0,0,0,0.1)", borderRadius: 24, padding: "5px 14px",
            fontSize: 13, fontWeight: 600, color: "rgba(0,0,0,0.65)", letterSpacing: "0.01em", marginBottom: 28,
          }}>מחוץ למסכים · פעילויות ODT לבתי ספר</div>

          <h1 className="hero-h1" style={{
            fontSize: isMobile ? 40 : isTablet ? 52 : 64,
            fontWeight: 800, color: BLACK,
            lineHeight: 1.04, margin: "0 0 20px", letterSpacing: "-0.032em",
          }}>
            יוצאים מהמסך,<br />
            מתחברים לחוויה
          </h1>

          <p style={{ fontSize: isMobile ? 17 : 18, lineHeight: 1.7, color: "rgba(12,12,12,0.68)", margin: "0 0 40px", maxWidth: 420 }}>
            פעילויות ODT וימי שיא, לצד מגוון רחב של חוויות שמחברות בין תלמידים דרך משחק, תנועה, שיתוף פעולה ואתגר.
          </p>


          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <Link to="/contact" className="btn-primary">צרו קשר עכשיו</Link>
            <Link to="/activities" className="btn-secondary">לכל הפעילויות</Link>
          </div>
        </div>

        {/* Photo */}
        <div className="hero-split-photo" style={{
          position: "relative",
          height: isMobile ? 360 : "100%",
          minHeight: isMobile ? 360 : 560,
          overflow: "hidden",
        }}>
          <img
            src="https://images.unsplash.com/photo-1776243321350-9a1678266e06?w=1400&h=1100&fit=crop&auto=format&q=85"
            alt="תלמידים בפעילות משיכת חבל קבוצתית בשטח פתוח"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", display: "block" }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(to right, transparent 48%, rgba(255,199,19,0.6) 100%)`,
            pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(to top, rgba(12,12,12,0.18) 0%, transparent 36%)",
            pointerEvents: "none",
          }} />
          {!isMobile && (
            <div style={{
              position: "absolute", bottom: 32, right: 28,
              backgroundColor: "rgba(12,12,12,0.82)",
              backdropFilter: "blur(12px)",
              borderRadius: 14, padding: "12px 18px",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%", backgroundColor: YELLOW,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                {icons.team(BLACK)}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: WHITE, lineHeight: 1.2 }}>פעילות מותאמת אישית</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 2 }}>לכל שכבה לכל בית ספר</div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ══ SECTION 2 — מיומנויות ══ */}
      <section style={{ backgroundColor: WHITE, padding: isMobile ? "72px 0" : "96px 0 104px" }}>
        <div style={W}>
          <div style={{ marginBottom: isMobile ? 44 : 60, maxWidth: 600 }}>
            <h2 className="section-h2" style={{
              fontSize: isMobile ? 30 : 44, fontWeight: 800, color: BLACK,
              margin: "0 0 14px", letterSpacing: "-0.024em", lineHeight: 1.1,
            }}>מה מחכה לכם מחוץ למסך?</h2>
            <p style={{ fontSize: 17, color: MUTED, margin: 0, lineHeight: 1.65 }}>
              כל פעילות בנויה לפתח מיומנויות חיים אמיתיות — שנשארות הרבה אחרי שהפעילות מסתיימת.
            </p>
          </div>

          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: isMobile ? 14 : 20 }}>
            {[
              { label: "עבודת צוות",         desc: "שיתוף פעולה ועבודה משותפת לאורך כל הדרך.",     icon: icons.team,   color: CORAL, bg: "#FEF0EE", border: "#F9D0CB" },
              { label: "חשיבה ופתרון בעיות", desc: "אתגרים שמפתחים חשיבה יצירתית בצוות.",          icon: icons.bulb,   color: GREEN, bg: "#EEF5EF", border: "#CAE0CB" },
              { label: "תקשורת",              desc: "תרגול תקשורת ברורה ואמפתית בין חברי הקבוצה.", icon: icons.speech, color: BLUE,  bg: "#EDF0F6", border: "#C4CEDF" },
              { label: "מנהיגות",             desc: "עידוד כל אחד לתרום, לקחת אחריות ולהוביל.",     icon: icons.star,   color: CORAL, bg: "#FEF0EE", border: "#F9D0CB" },
            ].map(item => (
              <div key={item.label} className="skill-card" style={{
                backgroundColor: WHITE, border: `1.5px solid ${item.border}`,
                borderRadius: 16, padding: isMobile ? "22px 18px" : "28px 24px",
                borderRight: `4px solid ${item.color}`,
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%", backgroundColor: item.bg,
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16,
                }}>
                  {item.icon(item.color)}
                </div>
                <h3 style={{ fontSize: isMobile ? 15 : 17, fontWeight: 700, color: BLACK, margin: "0 0 8px", lineHeight: 1.25 }}>{item.label}</h3>
                <p style={{ fontSize: 14, color: MUTED, margin: 0, lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECTION 3 — איך זה עובד? ══ */}
      <section style={{ backgroundColor: PAGE_BG, padding: isMobile ? "64px 0" : "80px 0" }}>
        <div style={W}>
          <div className="steps-card" style={{
            backgroundColor: WHITE, borderRadius: 24,
            padding: isMobile ? "40px 24px 48px" : "64px 72px 72px",
            boxShadow: "0 2px 16px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.04)",
          }}>
            <div style={{ marginBottom: isMobile ? 44 : 56, textAlign: "center" }}>
              <h2 className="section-h2" style={{
                fontSize: isMobile ? 30 : 44, fontWeight: 800, color: BLACK,
                margin: "0 0 10px", letterSpacing: "-0.024em", lineHeight: 1.1,
              }}>איך זה עובד?</h2>
              <p style={{ fontSize: 16, color: MUTED, margin: 0 }}>ארבעה שלבים פשוטים מהפנייה ועד החוויה</p>
            </div>

            <div style={{ position: "relative" }}>
              <div className="step-connector" style={{
                position: "absolute", top: 36, right: "12.5%", left: "12.5%",
                height: 0, borderTop: `2px dashed ${BORDER}`, zIndex: 0,
              }} />
              <div className="steps-grid" style={{
                display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
                gap: 20, position: "relative", zIndex: 1,
              }}>
                {[
                  { n: "01", label: "יוצרים קשר",            desc: "פונים אלינו ומספרים לנו על הקבוצה.",   bg: CORAL,  fg: WHITE },
                  { n: "02", label: "בוחרים פעילות מתאימה",  desc: "מתאימים יחד פעילות לגיל ולמטרות.",     bg: GREEN,  fg: WHITE },
                  { n: "03", label: "יוצאים מהמסך",           desc: "יוצאים לשטח לחוויה בלתי נשכחת.",     bg: BLUE,   fg: WHITE },
                  { n: "04", label: "שומרים על הערכים",       desc: "מחזקים קשרים, מנהיגות ועבודת צוות.", bg: YELLOW, fg: BLACK },
                ].map(step => (
                  <div key={step.n} style={{ textAlign: "center" }}>
                    <div style={{
                      width: 72, height: 72, borderRadius: "50%", backgroundColor: step.bg,
                      margin: "0 auto 22px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      boxShadow: `0 8px 24px ${step.bg}55`,
                    }}>
                      <span style={{ fontSize: 20, fontWeight: 800, color: step.fg, letterSpacing: "-0.03em" }}>{step.n}</span>
                    </div>
                    <h3 style={{ fontSize: isMobile ? 14 : 16, fontWeight: 700, color: BLACK, margin: "0 0 8px", lineHeight: 1.3 }}>{step.label}</h3>
                    <p style={{ fontSize: 13, color: MUTED, margin: 0, lineHeight: 1.7, maxWidth: 160, marginLeft: "auto", marginRight: "auto" }}>{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>


     
      {/* ══ SECTION 4 — למי זה מתאים? ══ */}
      <section style={{
        backgroundColor: WHITE,
        padding: isMobile ? "72px 0" : "96px 0 104px"
      }}>
        <div style={W}>
          <div style={{
            textAlign: "center",
            marginBottom: isMobile ? 44 : 56
          }}>
            <h2 className="section-h2" style={{
              fontSize: isMobile ? 30 : 44,
              fontWeight: 800,
              color: BLACK,
              margin: "0 0 12px",
              letterSpacing: "-0.024em",
              lineHeight: 1.1,
            }}>למי זה מתאים?</h2>

            <p style={{
              fontSize: 17,
              color: MUTED,
              margin: 0
            }}>
              פעילויות מותאמות לכל קהל ולכל מטרה
            </p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile
              ? "1fr"
              : isTablet
              ? "repeat(2, 1fr)"
              : "repeat(4, 1fr)",
            gap: 20
          }}>
            {[
              {
                level: "בתי ספר יסודיים ועל־יסודיים",
                ages: "כיתות א׳–י״ב",
                desc: "ימי שיא, פעילויות ODT, ימי ספורט ותוכניות ערכיות המותאמות לכל שכבת גיל.",
                accent: CORAL,
                bg: "#FEF0EE"
              },
              {
                level: "צוותי חינוך והוראה",
                ages: "מורים וצוותים חינוכיים",
                desc: "פעילויות גיבוש והעצמה לחיזוק התקשורת, שיתוף הפעולה ותחושת השייכות בצוות.",
                accent: GREEN,
                bg: "#EEF5EF"
              },
              {
                level: "חברות וארגונים",
                ages: "עובדים וצוותים מקצועיים",
                desc: "ימי גיבוש חווייתיים לחיזוק עבודת הצוות, התקשורת והחיבור בין העובדים.",
                accent: BLUE,
                bg: "#EDF0F6"
              },
              {
                level: "משפחות וקבוצות קטנות",
                ages: "אירועים וקבוצות פרטיות",
                desc: "פעילויות בוטיק בהתאמה אישית, המשלבות אתגרים, הנאה וזמן איכות משותף.",
                accent: "#927019",
                bg: "#FFF8DC"
              },
            ].map(card => (
              <div key={card.level}
                className="level-card"
                style={{
                  backgroundColor: WHITE,
                  borderRadius: 20,
                  border: `1.5px solid ${BORDER}`,
                  borderTop: `5px solid ${card.accent}`,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column"
                }}>
                <div style={{
                  backgroundColor: card.bg,
                  padding: "24px 22px",
                  minHeight: 140,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center"
                }}>
                  <div style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: card.accent,
                    marginBottom: 10
                  }}>
                    {card.ages}
                  </div>

                  <div style={{
                    fontSize: isMobile ? 28 : 30,
                    fontWeight: 800,
                    color: card.accent,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em"
                  }}>
                    {card.level}
                  </div>
                </div>

                <div style={{
                  padding: "20px 22px 28px",
                  flex: 1
                }}>
                  <p style={{
                    fontSize: 15,
                    color: MUTED,
                    margin: 0,
                    lineHeight: 1.75
                  }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ══ הכתבות עלינו ══ */}
      <section style={{ backgroundColor: PAGE_BG, padding: isMobile ? "72px 0" : "96px 0" }}>
        <div style={W}>
          <div style={{ textAlign: "center", marginBottom: isMobile ? 40 : 52 }}>
            <h2 className="section-h2" style={{
              fontSize: isMobile ? 30 : 44, fontWeight: 800, color: BLACK,
              margin: "0 0 10px", letterSpacing: "-0.024em", lineHeight: 1.1,
            }}>
              הכתבות עלינו
            </h2>
            <p style={{ fontSize: 17, color: MUTED, margin: 0 }}>מחוץ למסכים בתקשורת</p>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: 22,
            alignItems: "stretch",
          }}>
            {/* כל העיר */}
            <a
              href="https://www.kolhair.co.il/education/267173/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: WHITE, borderRadius: 22, border: `1.5px solid ${BORDER}`,
                overflow: "hidden", textDecoration: "none", color: BLACK,
                display: "flex", flexDirection: "column", minHeight: 430,
                boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
              }}
            >
              <div style={{
                height: 190, backgroundColor: WHITE, display: "flex",
                alignItems: "center", justifyContent: "center", padding: 32,
                borderBottom: `1px solid ${BORDER}`,
              }}>
                <img
                  src="/assets/kolhair-logo.png"
                  alt="כל העיר ירושלים"
                  style={{ maxWidth: "78%", maxHeight: 105, width: "auto", height: "auto", objectFit: "contain" }}
                />
              </div>
              <div style={{ padding: "26px 24px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: CORAL, marginBottom: 10 }}>כל העיר ירושלים</div>
                <h3 style={{ fontSize: 21, fontWeight: 800, color: BLACK, lineHeight: 1.35, margin: "0 0 12px" }}>
                  המילואימניקיות הירושלמיות שמנתקות את התלמידים מהמסכים
                </h3>
                <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, margin: "0 0 24px" }}>
                  כתבה על מחוץ למסכים, הפעילויות שלנו והחיבור בין תלמידים דרך חוויה, עבודת צוות ופעילות מחוץ למסך.
                </p>
                <div style={{ marginTop: "auto", fontSize: 15, fontWeight: 800, color: BLACK }}>לקריאת הכתבה ←</div>
              </div>
            </a>

            {/* רשת 13 */}
            <div style={{
              backgroundColor: WHITE, borderRadius: 22, border: `1.5px solid ${BORDER}`,
              overflow: "hidden", minHeight: 430, boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
            }}>
              {activeMedia !== "reshet13" ? (
                <button
                  type="button"
                  onClick={() => setActiveMedia("reshet13")}
                  style={{
                    border: "none", padding: 0, margin: 0, width: "100%", height: "100%",
                    background: "transparent", cursor: "pointer", textAlign: "right",
                    fontFamily: "'Assistant', sans-serif", color: BLACK,
                    display: "flex", flexDirection: "column",
                  }}
                >
                  <div style={{
                    height: 190, backgroundColor: WHITE, display: "flex",
                    alignItems: "center", justifyContent: "center", padding: 32,
                    borderBottom: `1px solid ${BORDER}`, position: "relative",
                  }}>
                    <img
                      src="/assets/reshet13-logo.png"
                      alt="רשת 13"
                      style={{ maxWidth: "70%", maxHeight: 105, width: "auto", height: "auto", objectFit: "contain" }}
                    />
                    <div style={{
                      position: "absolute", left: 18, bottom: 18, width: 46, height: 46,
                      borderRadius: "50%", backgroundColor: BLACK, color: WHITE,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 18, paddingLeft: 3,
                    }}>▶</div>
                  </div>
                  <div style={{ padding: "26px 24px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: CORAL, marginBottom: 10 }}>רשת 13</div>
                    <h3 style={{ fontSize: 21, fontWeight: 800, color: BLACK, lineHeight: 1.35, margin: "0 0 12px" }}>
                      מחוץ למסכים ברשת 13
                    </h3>
                    <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, margin: "0 0 24px" }}>
                      צפו בכתבה על היוזמה שלנו ועל הפעילויות שמוציאות תלמידים מהמסכים ומחברות ביניהם.
                    </p>
                    <div style={{ marginTop: "auto", fontSize: 15, fontWeight: 800, color: BLACK }}>לצפייה בכתבה ←</div>
                  </div>
                </button>
              ) : (
                <div style={{ padding: 18, display: "flex", flexDirection: "column", height: "100%" }}>
                  <video controls autoPlay playsInline style={{
                    width: "100%", maxHeight: 360, borderRadius: 14, backgroundColor: BLACK,
                  }}>
                    <source src="/assets/reshet13.mp4" type="video/mp4" />
                    הדפדפן שלך אינו תומך בווידאו.
                  </video>
                  <button
                    type="button"
                    onClick={() => setActiveMedia(null)}
                    style={{
                      marginTop: 16, alignSelf: "center", border: `1.5px solid ${BLACK}`,
                      backgroundColor: WHITE, color: BLACK, borderRadius: 10,
                      padding: "9px 20px", fontFamily: "'Assistant', sans-serif",
                      fontSize: 14, fontWeight: 700, cursor: "pointer",
                    }}
                  >
                    חזרה
                  </button>
                </div>
              )}
            </div>

            {/* גל״צ */}
            <div style={{
              backgroundColor: WHITE, borderRadius: 22, border: `1.5px solid ${BORDER}`,
              overflow: "hidden", minHeight: 430, boxShadow: "0 4px 18px rgba(0,0,0,0.04)",
            }}>
              {activeMedia !== "galatz" ? (
                <button
                  type="button"
                  onClick={() => setActiveMedia("galatz")}
                  style={{
                    border: "none", padding: 0, margin: 0, width: "100%", height: "100%",
                    background: "transparent", cursor: "pointer", textAlign: "right",
                    fontFamily: "'Assistant', sans-serif", color: BLACK,
                    display: "flex", flexDirection: "column",
                  }}
                >
                  <div style={{
                    height: 190, backgroundColor: WHITE, display: "flex",
                    alignItems: "center", justifyContent: "center", padding: 32,
                    borderBottom: `1px solid ${BORDER}`, position: "relative",
                  }}>
                    <img
                      src="/assets/galatz-logo.jpg"
                      alt="גלי צה״ל"
                      style={{ maxWidth: "70%", maxHeight: 105, width: "auto", height: "auto", objectFit: "contain" }}
                    />
                    <div style={{
                      position: "absolute", left: 18, bottom: 18, width: 46, height: 46,
                      borderRadius: "50%", backgroundColor: BLACK, color: WHITE,
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21,
                    }}>♪</div>
                  </div>
                  <div style={{ padding: "26px 24px 28px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: CORAL, marginBottom: 10 }}>גל״צ</div>
                    <h3 style={{ fontSize: 21, fontWeight: 800, color: BLACK, lineHeight: 1.35, margin: "0 0 12px" }}>
                      מחוץ למסכים בגלי צה״ל
                    </h3>
                    <p style={{ fontSize: 15, color: MUTED, lineHeight: 1.7, margin: "0 0 24px" }}>
                      האזינו לראיון שלנו בתוכנית שגרת חירום בגלי צה״ל על מחוץ למסכים והפעילות עם תלמידים.
                    </p>
                    <div style={{ marginTop: "auto", fontSize: 15, fontWeight: 800, color: BLACK }}>להאזנה לראיון ←</div>
                  </div>
                </button>
              ) : (
                <div style={{
                  padding: "32px 22px", minHeight: 430, display: "flex",
                  flexDirection: "column", justifyContent: "center",
                  alignItems: "center", textAlign: "center",
                }}>
                  <img
                    src="/assets/galatz-logo.jpg"
                    alt="גלי צה״ל"
                    style={{ maxWidth: 170, maxHeight: 90, marginBottom: 24, objectFit: "contain" }}
                  />
                  <h3 style={{ fontSize: 21, fontWeight: 800, margin: "0 0 22px", color: BLACK }}>
                    הראיון שלנו בגלי צה״ל
                  </h3>
                  <audio controls autoPlay style={{ width: "100%", marginBottom: 20 }}>
                    <source src="/assets/galatz.mp3" type="audio/mpeg" />
                    הדפדפן שלך אינו תומך באודיו.
                  </audio>
                  <button
                    type="button"
                    onClick={() => setActiveMedia(null)}
                    style={{
                      border: `1.5px solid ${BLACK}`, backgroundColor: WHITE,
                      color: BLACK, borderRadius: 10, padding: "9px 20px",
                      fontFamily: "'Assistant', sans-serif", fontSize: 14,
                      fontWeight: 700, cursor: "pointer",
                    }}
                  >
                    חזרה
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ backgroundColor: PAGE_BG, padding: isMobile ? "32px 0 72px" : "40px 0 88px" }}>
        <div style={W}>
          <div className="cta-box" style={{
            backgroundColor: CORAL, borderRadius: 28,
            padding: isMobile ? "56px 24px" : "96px 80px",
            position: "relative", overflow: "hidden", textAlign: "center",
          }}>
            <div style={{
              position: "absolute", top: -60, left: -60,
              width: 240, height: 240, borderRadius: "50%",
              backgroundColor: "rgba(255,255,255,0.06)", pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", bottom: -40, right: -40,
              width: 180, height: 180, borderRadius: "50%",
              backgroundColor: "rgba(0,0,0,0.06)", pointerEvents: "none",
            }} />
            <div style={{ position: "relative", zIndex: 1, maxWidth: 580, margin: "0 auto" }}>
              <h2 className="section-h2" style={{
                fontSize: isMobile ? 30 : 46, fontWeight: 800, color: WHITE,
                lineHeight: 1.12, margin: "0 0 14px", letterSpacing: "-0.026em",
              }}>
                החוויה האמיתית מתחילה<br />מחוץ למסך.
              </h2>
              <p style={{ fontSize: 17, color: "rgba(255,255,255,0.78)", margin: "0 0 40px", lineHeight: 1.65 }}>
                מנהלי בתי ספר ורכזים — בואו נבנה יחד את הפעילות המושלמת לקבוצה שלכן.
              </p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <Link to="/contact" className="btn-cta">צרו קשר עכשיו</Link>
                <Link to="/activities" style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  height: 54, padding: "0 28px",
                  background: "transparent", color: WHITE,
                  border: "1.5px solid rgba(255,255,255,0.45)",
                  borderRadius: 10,
                  fontFamily: "'Assistant', sans-serif", fontSize: 15, fontWeight: 600,
                  cursor: "pointer", transition: "background 200ms ease, border-color 200ms ease",
                  whiteSpace: "nowrap", textDecoration: "none",
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "rgba(255,255,255,0.14)";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.8)";
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.45)";
                  }}
                >
                  לכל הפעילויות
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
