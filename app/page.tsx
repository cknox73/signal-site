import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Signal — Capital Allocator Intelligence | Callum Knox',
  description:
    'Structured sector and company intelligence for PE, VC, and family office investors. Built on intelligence doctrine. Delivered before the market moves.',
}

const sampleBrief = {
  ref: 'SIG-C-20260402-RELX',
  company: 'RELX (RELX)',
  date: '2026-04-02',
  score: 38,
  rating: 'WATCH',
  confidence: 'LOW',
  bluf: "RELX's composite score of 38 places it below the neutral threshold, driven primarily by a concerning -45.5% sector search velocity decline in Professional Services — a leading indicator of professional information consumption with a 2-4 quarter lag to revenue impact. Structural moat integrity remains stable; AI investments provide incremental moat strengthening. However, LOW confidence precludes confident positioning. Assessment rating WATCH is assigned; premium valuation introduces re-rating risk if sector multiple compression accelerates.",
  terrain: [
    {
      label: 'Proprietary Database Moat',
      text: "Elsevier scientific literature and LexisNexis legal/risk databases represent irreplaceable professional workflow infrastructure — deep switching costs, network effects, subscription recurring revenue. AI integration creates compounding advantage through training on proprietary content that competitors cannot replicate.",
    },
    {
      label: 'Professional Information Demand Trajectory',
      text: "The -45.5% sector search velocity decline is the most decision-relevant indicator — a leading signal of professional information consumption patterns that precedes revenue impact by 2-4 quarters. Academic and institutional budget constraints appear structural rather than cyclical.",
    },
    {
      label: 'Premium Valuation Vulnerability',
      text: "RELX trades above the Professional Services sector average, with subscription-recurring revenue justifying a premium multiple. However, the premium introduces re-rating risk if sector multiples compress or if the search velocity decline proves structural rather than cyclical.",
    },
  ],
  coa: "Intelligence assessment assigns MODERATE probability (40-55%) to the hypothesis that RELX faces structural demand deterioration in its core professional information markets. Conditions are likely to continue favouring a cautious analytical posture given: complete quantitative data failure preventing financial health confirmation; below-neutral intelligence score of 45 with LOW confidence; premium valuation introducing re-rating risk. The structural moat remains intact, providing some downside protection. UK-specific data source integration is assessed as necessary before reliable positioning. WATCH rating reflects analytical conditions requiring data remediation. No financial position is recommended based on this assessment.",
}

export default function HomePage() {
  return (
    <div>
      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: 'var(--cream)',
        borderBottom: '1px solid var(--cream-rule)',
        padding: '20px 80px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--signal)', fontWeight: 400,
        }}>
          signal
        </span>
        <div style={{ display: 'flex', gap: '40px' }}>
          <a href="#product" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--smoke)', textDecoration: 'none',
          }}>Product</a>
          <a href="#sample" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--smoke)', textDecoration: 'none',
          }}>Sample</a>
          <a href="#pricing" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--smoke)', textDecoration: 'none',
          }}>Pricing</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        backgroundColor: 'var(--cream)',
        padding: '200px 80px 160px',
        borderBottom: '1px solid var(--cream-rule)',
        minHeight: '100vh',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
      }}>
        <div style={{ maxWidth: '900px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--signal)', marginBottom: '40px',
          }}>
            signal — capital allocator intelligence
          </p>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: 'clamp(3rem, 6vw, 7rem)',
            lineHeight: 1.0,
            letterSpacing: '-0.025em',
            color: 'var(--ink)',
            marginBottom: '48px',
          }}>
            The intelligence briefing your portfolio<br />
            <em>companies aren't getting.</em>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '1.05rem',
            fontWeight: 300,
            lineHeight: 1.8,
            color: 'var(--smoke)',
            maxWidth: '520px',
            marginBottom: '56px',
          }}>
            Structured sector and company intelligence for PE, VC, and family office investors. Built on intelligence doctrine. Delivered before the market moves.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
            <a href="mailto:cknox73@outlook.com?subject=Signal%20Early%20Access%20Request" style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              backgroundColor: 'var(--dark)',
              color: 'var(--cream)',
              padding: '16px 32px',
              textDecoration: 'none',
              display: 'inline-block',
            }}>
              Request early access &rarr;
            </a>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '0.1em',
              color: 'var(--ash)',
            }}>
              Currently in private beta. No waitlist. Direct onboarding.
            </p>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section id="problem" style={{
        backgroundColor: 'var(--parchment)',
        padding: '120px 80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '760px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '32px',
          }}>
            The information asymmetry is structural
          </p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
            marginBottom: '40px',
            lineHeight: 1.1,
          }}>
            Operators know the terrain.<br />Allocators read reports.
          </h2>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.9,
            color: 'var(--smoke)', marginBottom: '28px',
          }}>
            The average fund manager reads what everyone else reads — sell-side research, public filings, press coverage. By the time a thesis is consensus, the position is already priced in. The edge belongs to whoever has better terrain intelligence.
          </p>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.9,
            color: 'var(--smoke)', marginBottom: '28px',
          }}>
            Operators inside a sector see the pattern of life — hiring patterns, customer behaviour, supplier chatter, the small signals that precede public announcements by quarters. Allocators read the aftermath. Signal bridges that gap using the same intelligence methodology that identifies threats before they materialise.
          </p>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.9,
            color: 'var(--smoke)',
          }}>
            This isn't market commentary. It's structured assessment — BLUF, terrain, signals, key terrain, recommended course of action — in the format that maps to how intelligence professionals actually make decisions under uncertainty.
          </p>
        </div>
      </section>

      {/* THE PRODUCT */}
      <section id="product" style={{
        backgroundColor: 'var(--cream)',
        padding: '120px 80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '1100px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '40px',
          }}>
            What Signal delivers
          </p>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1px',
            background: 'var(--cream-rule)',
          }}>
            {/* Card 1 */}
            <div style={{
              backgroundColor: 'var(--cream)',
              padding: '48px 40px',
            }}>
              <p style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--signal)', marginBottom: '24px',
              }}>
                Sector Briefs
              </p>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 400,
                fontSize: '1.5rem',
                letterSpacing: '-0.01em',
                color: 'var(--ink)',
                marginBottom: '20px',
                lineHeight: 1.2,
              }}>
                Monthly sector assessment.
              </h3>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.8,
                color: 'var(--smoke)',
              }}>
                Structured assessment of a sector — BLUF, terrain, quantitative signals, key terrain, and recommended course of action. The same format used by intelligence professionals to brief decision-makers before they act.
              </p>
            </div>

            {/* Card 2 */}
            <div style={{
              backgroundColor: 'var(--cream)',
              padding: '48px 40px',
            }}>
              <p style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--signal)', marginBottom: '24px',
              }}>
                Company Monitors
              </p>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 400,
                fontSize: '1.5rem',
                letterSpacing: '-0.01em',
                color: 'var(--ink)',
                marginBottom: '20px',
                lineHeight: 1.2,
              }}>
                Quarterly company intelligence.
              </h3>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.8,
                color: 'var(--smoke)',
              }}>
                Moat assessment, insider signals, price momentum, pattern of life analysis, and red team challenges. Each monitor is scored and confidence-rated — no hedging disguised as insight.
              </p>
            </div>

            {/* Card 3 */}
            <div style={{
              backgroundColor: 'var(--cream)',
              padding: '48px 40px',
            }}>
              <p style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase',
                color: 'var(--signal)', marginBottom: '24px',
              }}>
                The Method
              </p>
              <h3 style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 400,
                fontSize: '1.5rem',
                letterSpacing: '-0.01em',
                color: 'var(--ink)',
                marginBottom: '20px',
                lineHeight: 1.2,
              }}>
                Intelligence doctrine, not templates.
              </h3>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.8,
                color: 'var(--smoke)',
              }}>
                Every assessment applies OODA, PMESII-ASCOPE, Key Terrain, and Pattern of Life — the same frameworks used in intelligence analysis. Methodology is disclosed. Confidence is quantified. Anomalies are flagged.
              </p>
            </div>
          </div>

          <div style={{
            marginTop: '60px',
            display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
            gap: '1px', background: 'var(--cream-rule)',
          }}>
            {[
              { label: 'Sectors covered', value: '4 per quarter' },
              { label: 'Companies monitored', value: '2 per quarter' },
              { label: 'Confidence language', value: 'Quantified, not hedged' },
            ].map(item => (
              <div key={item.label} style={{
                backgroundColor: 'var(--parchment)',
                padding: '28px 32px',
              }}>
                <p style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase',
                  color: 'var(--ash)', marginBottom: '8px',
                }}>
                  {item.label}
                </p>
                <p style={{
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  fontWeight: 400,
                  fontSize: '1.1rem',
                  color: 'var(--ink)',
                }}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLE BRIEF EXCERPT */}
      <section id="sample" style={{
        backgroundColor: 'var(--dark)',
        padding: '120px 80px',
        borderBottom: '1px solid var(--charcoal)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '48px',
          }}>
            A brief looks like this
          </p>

          {/* Brief ref */}
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.14em',
            color: 'var(--ash)', marginBottom: '32px',
          }}>
            {sampleBrief.ref} &nbsp;&bull;&nbsp; {sampleBrief.company} &nbsp;&bull;&nbsp; {sampleBrief.date} &nbsp;&bull;&nbsp; Score: {sampleBrief.score} &nbsp;&bull;&nbsp; {sampleBrief.rating}
          </p>

          {/* BLUF */}
          <div style={{ marginBottom: '56px' }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#6B7280', marginBottom: '16px',
            }}>
              BLUF
            </p>
            <p style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
              lineHeight: 1.6,
              color: '#E5E1D8',
            }}>
              {sampleBrief.bluf}
            </p>
          </div>

          {/* Key Terrain */}
          <div style={{ marginBottom: '56px' }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#6B7280', marginBottom: '24px',
            }}>
              Key Terrain
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              {sampleBrief.terrain.map((t, i) => (
                <div key={i}>
                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.55rem', letterSpacing: '0.12em',
                    color: '#4B7289', marginBottom: '10px',
                  }}>
                    {String(i + 1).padStart(2, '0')} &mdash; {t.label.toUpperCase()}
                  </p>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.8,
                    color: '#9A958A',
                  }}>
                    {t.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Course of Action */}
          <div>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#6B7280', marginBottom: '16px',
            }}>
              Recommended Course of Action
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.9,
              color: '#9A958A',
            }}>
              {sampleBrief.coa}
            </p>
          </div>

          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.1em',
            color: '#4B4540', marginTop: '56px',
          }}>
            This is a Company Monitor. Sector Briefs follow the same format at the portfolio level.
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{
        backgroundColor: 'var(--cream)',
        padding: '120px 80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '600px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '32px',
          }}>
            Early access — limited
          </p>

          <h2 style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            letterSpacing: '-0.02em',
            color: 'var(--ink)',
            marginBottom: '16px',
            lineHeight: 1.1,
          }}>
            Signal — Capital Allocator Intelligence
          </h2>

          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300, fontSize: '1.4rem',
            color: 'var(--smoke)', marginBottom: '48px',
          }}>
            From £750/month &mdash; annual billing
          </p>

          <div style={{
            border: '1px solid var(--cream-rule)',
            padding: '40px',
            marginBottom: '32px',
          }}>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase',
              color: 'var(--ash)', marginBottom: '24px',
            }}>
              What's included
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                '4 sector briefs per quarter — one per month, rotating across your priority sectors',
                '2 company monitors per quarter — specific companies on your watchlist',
                'Quarterly strategy note — cross-sector terrain assessment and thematic positioning',
                'Direct access to methodology notes and framework documentation',
                'Priority query channel — one question per month, answered in brief format',
              ].map(item => (
                <li key={item} style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.6,
                  color: 'var(--smoke)',
                  paddingLeft: '20px',
                  borderLeft: '2px solid var(--cream-rule)',
                }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <a href="mailto:cknox73@outlook.com?subject=Signal%20Early%20Access%20Request" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.65rem', letterSpacing: '0.16em', textTransform: 'uppercase',
            backgroundColor: 'var(--dark)',
            color: 'var(--cream)',
            padding: '16px 32px',
            textDecoration: 'none',
            display: 'inline-block',
          }}>
            Request early access &rarr;
          </a>

          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.1em',
            color: 'var(--ash)', marginTop: '20px',
          }}>
            Annual billing. Cancel any time. Direct onboarding — no self-serve.
          </p>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section style={{
        backgroundColor: 'var(--parchment)',
        padding: '100px 80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{
          maxWidth: '1100px',
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: '80px', alignItems: 'start',
        }}>
          <div>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--ash)', marginBottom: '24px',
            }}>
              About
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
              marginBottom: '28px',
              lineHeight: 1.1,
            }}>
              Callum Knox
            </h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.9,
              color: 'var(--smoke)', marginBottom: '20px',
            }}>
              Eight years in MOD intelligence analysis — geospatial, network, and signals intelligence. Trained to build a picture of reality from fragments before the full picture exists. That methodology — OODA, PMESII, Key Terrain, Pattern of Life — doesn't stop being useful when you leave government.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.9,
              color: 'var(--smoke)', marginBottom: '32px',
            }}>
              Since leaving: strategy consulting at Capgemini Invent, data transformation at IHG and Randstad, and building independent intelligence products for operators and allocators. The book is a distillation of that work — this product is where the methodology lives in operational form.
            </p>
            <a href="https://callumknox.com" style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--smoke)', textDecoration: 'none',
            }}>
              callumknox.com &rarr;
            </a>
          </div>

          <div>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.58rem', letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--ash)', marginBottom: '24px',
            }}>
              The method
            </p>
            <h2 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(1.6rem, 3vw, 2.5rem)',
              letterSpacing: '-0.02em',
              color: 'var(--ink)',
              marginBottom: '28px',
              lineHeight: 1.1,
            }}>
              Why intelligence doctrine applies to capital allocation
            </h2>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.9,
              color: 'var(--smoke)', marginBottom: '20px',
            }}>
              Capital allocation is an intelligence problem. You have incomplete data, multiple actors with conflicting incentives, and a need to act before the picture is complete. The same conditions intelligence professionals operate in every day.
            </p>
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.9,
              color: 'var(--smoke)', marginBottom: '32px',
            }}>
              OODA loops map to investment thesis formation. Key Terrain maps to critical competitive moats. PMESII maps to the external environment that determines whether a strategy succeeds or fails. Pattern of Life maps to the behavioural signals that precede public disclosures. Signal is the application of that doctrine to portfolio intelligence.
            </p>
            <a href="https://thegroundtruth.beehiiv.com" style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: 'var(--smoke)', textDecoration: 'none',
            }}>
              Ground Truth — the free weekly briefing &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        backgroundColor: 'var(--dark)',
        padding: '48px 80px',
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.14em',
            color: '#4B4540',
          }}>
            signal &mdash; a Callum Knox product &nbsp;&nbsp;&bull;&nbsp;&nbsp; {new Date().getFullYear()}
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="mailto:cknox73@outlook.com" style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: '#4B4540', textDecoration: 'none',
            }}>
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
