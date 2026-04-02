import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sample Brief — RELX | Signal',
  description: 'A sample Company Monitor intelligence brief for RELX (RELX) — Professional Services sector.',
}

const brief = {
  ref: 'SIG-C-20260402-RELX',
  company: 'RELX (RELX)',
  sector: 'Professional Services',
  date: '2026-04-02',
  confidence: 'LOW',
  compositeScore: 38,
  assessment: 'WATCH',
  bluf: "RELX's composite score of 38 places it below the neutral threshold, driven primarily by a concerning -45.5% sector search velocity decline in Professional Services — a metric intelligence assessment treats as a leading indicator of professional information consumption with a 2-4 quarter lag to revenue impact. Structural moat integrity remains stable — proprietary databases preserve deep switching costs and recurring revenue, with AI investments providing incremental moat strengthening. However, LOW confidence precludes confident positioning: all quantitative metrics suffered CRITICAL DATA FAILURE, forcing default to neutral 50 across all financial dimensions. WATCH rating is assigned; premium valuation introduces re-rating risk if sector multiple compression accelerates or if the search velocity decline proves structural rather than cyclical.",

  terrain: `RELX exhibits a pattern-of-life assessment of transitioning, consistent with its documented evolution from traditional publishing toward data/analytics and AI-enhanced platforms. The company's systematic investment in technology infrastructure, subscription retention focus, and exhibition segment rationalisation align with documented strategic direction. Absence of insider data (UK FCA jurisdiction) and complete quantitative data failure prevents anomaly detection against baseline, creating a material analytical blind spot.

The structural moat is anchored by proprietary high-value databases — Elsevier scientific literature, LexisNexis legal records, and LexisNexis Risk Solutions — which generate deep switching costs, network effects, and subscription recurring revenue. AI/ML integration through products such as Lexis+ AI creates a compounding moat advantage, as training proprietary content on proprietary data surfaces insights competitors cannot replicate. Moat direction remains stable; content exclusivity is intact.

Three vulnerabilities require monitoring. First, academic and institutional budget constraints threaten scientific publishing revenue — universities making permanent reductions to research subscriptions. Second, AI-generated content threatens marginal content value across the portfolio. Third, the exhibition segment retains elevated risk of event cancellation recurrence and structural hybrid-work demand shifts that could permanently reduce corporate event spend.`,

  signals: [
    { label: 'Sector Search Velocity', value: '-45.5%', direction: 'Negative', rag: '🔴 RED', reliability: 'MEDIUM', note: 'Leading indicator; precedes revenue 2-4 quarters' },
    { label: 'Intelligence Score', value: '45', direction: 'Below neutral', rag: '🔴 RED', reliability: 'MEDIUM', note: 'Below neutral; driven by search velocity decline' },
    { label: 'Price Momentum 12m', value: '-15.17%', direction: 'Negative', rag: '🔴 RED', reliability: 'HIGH', note: 'Confirmed from market data' },
    { label: 'Moat Direction', value: 'Stable', direction: 'Neutral', rag: '🟢 GREEN', reliability: 'MEDIUM', note: 'AI investments incrementally strengthening' },
    { label: 'Revenue Momentum', value: '50 (neutral)', direction: 'Neutral', rag: '🟡 AMBER', reliability: 'LOW', note: 'No data — SimFin HTTP 401' },
    { label: 'Margin Health', value: '50 (neutral)', direction: 'Neutral', rag: '🟡 AMBER', reliability: 'LOW', note: 'No data — quarterly income statement empty' },
  ],

  keyTerrain: [
    {
      name: 'Proprietary Database Moat',
      text: 'Elsevier scientific literature and LexisNexis legal/risk databases represent irreplaceable professional workflow infrastructure generating deep switching costs, network effects, and subscription recurring revenue. AI integration creates compounding advantage through training on proprietary content competitors cannot replicate. Moat direction stable; monetization potential under pressure from demand-side deterioration.',
    },
    {
      name: 'Professional Information Demand Trajectory',
      text: 'The -45.5% sector search velocity decline is the most decision-relevant indicator — a leading signal of professional information consumption patterns that precedes revenue impact by 2-4 quarters. Combined with structural academic and institutional budget constraints making permanent reductions to research subscriptions, this suggests structural rather than cyclical demand erosion.',
    },
    {
      name: 'Premium Valuation Vulnerability',
      text: "RELX trades above the Professional Services sector average, with subscription-recurring revenue justifying a premium multiple. At composite sector score of 31 versus RELX's 38, the premium is modest. If sector multiple compression accelerates — driven by sector weakness or sustained demand erosion — the premium position becomes a liability rather than a protective buffer.",
    },
  ],

  coa: "Intelligence assessment assigns MODERATE probability (40-55%) to the hypothesis that RELX faces structural demand deterioration in its core professional information markets, manifesting through the observed -45.5% sector search velocity decline and reinforcing exhibition segment vulnerability. Conditions are likely to continue favouring a cautious analytical posture given: complete quantitative data failure preventing financial health confirmation; below-neutral intelligence score of 45 with LOW confidence; premium valuation introducing re-rating risk. The structural moat remains intact, providing some downside protection. UK-specific data source integration is assessed as necessary before reliable positioning. WATCH rating reflects analytical conditions requiring data remediation before any confident directional thesis can be advanced.",

  confirmsThesis: [
    { trigger: 'Sector search velocity recovers above -20% YoY within 2 quarters', implication: 'Would support intelligence score rebound — demand stabilisation, not structural erosion' },
    { trigger: 'Lexis+ AI subscription uptake disclosed above £50M annually', implication: 'Would confirm AI moat compounding thesis' },
    { trigger: 'Elsevier renewal rates hold above 85% in Q3-Q4 subscription cycle', implication: 'Would indicate academic budget constraints are cyclical, not structural' },
  ],

  refutesThesis: [
    { trigger: 'Academic segment revenue declines more than 10% YoY in UK statutory reporting', implication: 'Would confirm structural budget erosion with HIGH probability' },
    { trigger: 'Sector search velocity decline accelerates beyond -55% within 90 days', implication: 'Would signal accelerated demand deterioration exceeding baseline assumptions' },
    { trigger: 'RELX premium multiple compresses below 12x P/E while sector holds above 14x', implication: 'Would indicate RELX-specific deterioration, breaking sector calibration thesis' },
  ],

  disclaimer: 'This document constitutes an analytical assessment produced using intelligence methodology. It does not constitute financial advice and should not be construed as a recommendation to buy, sell, or hold any security or financial instrument. Confidence ratings reflect analytical conviction regarding structural conditions, not probability of financial outcomes. Callum Knox is not FCA-authorised. Readers should apply independent professional judgement.',
}

export default function SampleBriefPage() {
  return (
    <div style={{ backgroundColor: 'var(--cream)', minHeight: '100vh' }}>
      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        backgroundColor: 'var(--cream)',
        borderBottom: '1px solid var(--cream-rule)',
        padding: '20px 80px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <a href="/" style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: '0.6rem', letterSpacing: '0.22em', textTransform: 'uppercase',
          color: 'var(--signal)', fontWeight: 400, textDecoration: 'none',
        }}>
          signal
        </a>
        <div style={{ display: 'flex', gap: '40px' }}>
          <a href="/#product" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--smoke)', textDecoration: 'none',
          }}>Product</a>
          <a href="/#sample" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--smoke)', textDecoration: 'none',
          }}>Sample</a>
          <a href="/#pricing" style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.6rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: 'var(--smoke)', textDecoration: 'none',
          }}>Pricing</a>
        </div>
      </nav>

      {/* Brief Header */}
      <section style={{
        paddingTop: '160px',
        paddingBottom: '80px',
        padding: '160px 80px 80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.58rem', letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--signal)', marginBottom: '24px',
          }}>
            Sample Brief — Company Monitor
          </p>
          <div style={{ display: 'flex', gap: '32px', alignItems: 'baseline', marginBottom: '32px' }}>
            <h1 style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(2.5rem, 5vw, 5rem)',
              letterSpacing: '-0.025em',
              color: 'var(--ink)',
              lineHeight: 1.0,
            }}>
              {brief.company}
            </h1>
            <span style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.14em',
              color: 'var(--ash)',
              borderLeft: '2px solid var(--cream-rule)',
              paddingLeft: '16px',
            }}>
              {brief.sector}
            </span>
          </div>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.14em',
            color: 'var(--ash)',
          }}>
            {brief.ref} &nbsp;&bull;&nbsp; {brief.date} &nbsp;&bull;&nbsp; Confidence: {brief.confidence}
          </p>
        </div>
      </section>

      {/* BLUF */}
      <section style={{
        padding: '80px',
        borderBottom: '1px solid var(--cream-rule)',
        backgroundColor: 'var(--parchment)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '24px',
          }}>
            BLUF
          </p>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
            lineHeight: 1.65,
            color: 'var(--ink)',
          }}>
            {brief.bluf}
          </p>
        </div>
      </section>

      {/* Quantitative Signals */}
      <section style={{
        padding: '80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '32px',
          }}>
            Quantitative Signals
          </p>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--cream-rule)' }}>
                {['Signal', 'Value', 'Direction', 'RAG', 'Reliability', 'Notes'].map(h => (
                  <th key={h} style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.52rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: 'var(--ash)', textAlign: 'left', paddingBottom: '12px', fontWeight: 400,
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {brief.signals.map((s) => (
                <tr key={s.label} style={{ borderBottom: '1px solid var(--cream-rule)' }}>
                  <td style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', fontWeight: 300,
                    color: 'var(--smoke)', padding: '14px 0',
                  }}>{s.label}</td>
                  <td style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.75rem',
                    color: 'var(--ink)', padding: '14px 0',
                  }}>{s.value}</td>
                  <td style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', fontWeight: 300,
                    color: 'var(--smoke)', padding: '14px 0',
                  }}>{s.direction}</td>
                  <td style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.75rem', padding: '14px 0' }}>{s.rag}</td>
                  <td style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: '0.52rem', letterSpacing: '0.1em',
                    color: 'var(--ash)', padding: '14px 0',
                  }}>{s.reliability}</td>
                  <td style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', fontWeight: 300,
                    color: 'var(--ash)', padding: '14px 0',
                  }}>{s.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Terrain Assessment */}
      <section style={{
        padding: '80px',
        borderBottom: '1px solid var(--cream-rule)',
        backgroundColor: 'var(--parchment)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '32px',
          }}>
            Terrain Assessment
          </p>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.95,
            color: 'var(--smoke)', whiteSpace: 'pre-line',
          }}>
            {brief.terrain}
          </p>
        </div>
      </section>

      {/* Key Terrain */}
      <section style={{
        padding: '80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '40px',
          }}>
            Key Terrain
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {brief.keyTerrain.map((t, i) => (
              <div key={t.name}>
                <p style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '0.55rem', letterSpacing: '0.14em',
                  color: 'var(--signal)', marginBottom: '12px',
                }}>
                  {String(i + 1).padStart(2, '0')} &mdash; {t.name.toUpperCase()}
                </p>
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.875rem', fontWeight: 300, lineHeight: 1.9,
                  color: 'var(--smoke)',
                }}>
                  {t.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended Course of Action */}
      <section style={{
        padding: '80px',
        borderBottom: '1px solid var(--cream-rule)',
        backgroundColor: 'var(--parchment)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.55rem', letterSpacing: '0.22em', textTransform: 'uppercase',
            color: 'var(--ash)', marginBottom: '24px',
          }}>
            Recommended Course of Action
          </p>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.9rem', fontWeight: 300, lineHeight: 1.95,
            color: 'var(--smoke)',
          }}>
            {brief.coa}
          </p>
        </div>
      </section>

      {/* Indicators */}
      <section style={{
        padding: '80px',
        borderBottom: '1px solid var(--cream-rule)',
      }}>
        <div style={{ maxWidth: '820px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
          <div>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#2A6B4A', marginBottom: '20px',
            }}>
              Confirms thesis
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {brief.confirmsThesis.map((item) => (
                <div key={item.trigger}>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.8rem', fontWeight: 300, lineHeight: 1.7,
                    color: 'var(--smoke)', marginBottom: '6px',
                  }}>
                    {item.trigger}
                  </p>
                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.52rem', letterSpacing: '0.1em',
                    color: 'var(--ash)',
                  }}>
                    &rarr; {item.implication}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '0.55rem', letterSpacing: '0.16em', textTransform: 'uppercase',
              color: '#8B3A3A', marginBottom: '20px',
            }}>
              Refutes thesis
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {brief.refutesThesis.map((item) => (
                <div key={item.trigger}>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.8rem', fontWeight: 300, lineHeight: 1.7,
                    color: 'var(--smoke)', marginBottom: '6px',
                  }}>
                    {item.trigger}
                  </p>
                  <p style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: '0.52rem', letterSpacing: '0.1em',
                    color: 'var(--ash)',
                  }}>
                    &rarr; {item.implication}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section style={{
        padding: '48px 80px',
        backgroundColor: 'var(--dark)',
      }}>
        <div style={{ maxWidth: '820px' }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '0.52rem', letterSpacing: '0.1em',
            color: '#4B4540', lineHeight: 1.8,
          }}>
            {brief.disclaimer}
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: '80px',
        backgroundColor: 'var(--cream)',
        textAlign: 'center',
      }}>
        <p style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 300,
          fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
          letterSpacing: '-0.02em',
          color: 'var(--ink)',
          marginBottom: '32px',
          lineHeight: 1.2,
        }}>
          Ready to receive briefs like this?
        </p>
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
      </section>
    </div>
  )
}
