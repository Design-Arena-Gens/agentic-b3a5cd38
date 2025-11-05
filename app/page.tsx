import ContactForm from '../components/ContactForm';

export default function HomePage() {
  return (
    <>
      <section className="section hero">
        <div>
          <div className="badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 12h16M12 4v16" stroke="currentColor" strokeWidth="2"/></svg>
            Proven Enterprise Sales Consulting
          </div>
          <h1 style={{ marginTop: 12 }}>
            Build a repeatable enterprise sales engine that CEOs can trust
          </h1>
          <p style={{ marginTop: 12 }}>
            We help B2B companies design, operationalize, and scale their go?to?market: ICP and value narrative, deal mechanics, MEDDICC discipline, and board?level forecasting. Outcome: predictable pipeline, shorter cycles, and higher win rates.
          </p>
          <div className="ctaRow">
            <a className="buttonPrimary" href="#contact">Book a 30?minute strategy call</a>
            <a className="buttonSecondary" href="#services">Explore our approach</a>
          </div>
          <div className="trustRow">
            {["ACME", "Globex", "Initech", "Umbrella", "Stark", "Wayne"].map((name) => (
              <div key={name} className="logoCard" aria-label={`${name} logo`}>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="heroCard">
          <div className="stats">
            <div className="stat"><strong>3.1x</strong><div>Pipeline Velocity</div></div>
            <div className="stat"><strong>+22%</strong><div>Win Rate</div></div>
            <div className="stat"><strong>-34%</strong><div>Cycle Time</div></div>
          </div>
          <div style={{ marginTop: 16 }} className="card">
            <h3>CEO Scorecard</h3>
            <p style={{ marginTop: 6 }}>A clear, weekly operating cadence?leading indicators, forecast hygiene, and deal risk?tied to executive actions.</p>
          </div>
          <div className="grid2" style={{ marginTop: 12 }}>
            <div className="card">
              <h3>ICP & Value Narrative</h3>
              <p>Elevate from features to business outcomes that resonate in the C?suite.</p>
            </div>
            <div className="card">
              <h3>Opportunity Discipline</h3>
              <p>Operationalize MEDDICC and stage exit criteria to remove subjectivity.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section">
        <div className="grid2">
          <div className="card">
            <span className="kicker">Engagements</span>
            <h2>Designed for outcomes, not deliverables</h2>
            <p style={{ marginTop: 6 }}>
              We work directly with CEOs, CROs, and Sales Leaders to align strategy with execution. Typical engagements run 8?16 weeks and combine GTM design, enablement, and operating cadence.
            </p>
            <ul style={{ marginTop: 8, lineHeight: 1.9, color: 'var(--muted)' }}>
              <li>GTM audit and 90?day plan</li>
              <li>Board?ready forecast and pipeline hygiene</li>
              <li>Deal desk and pricing architecture</li>
              <li>Enterprise motion playbooks and enablement</li>
            </ul>
          </div>
          <div className="card">
            <span className="kicker">Case Study</span>
            <h2>Series B infrastructure SaaS</h2>
            <p style={{ marginTop: 6 }}>
              Reset ICP and value narrative, rebuilt stages and exit criteria, instituted a weekly revenue council. Result: 3.1? pipeline velocity, 22% win?rate lift within two quarters.
            </p>
            <div className="stats">
              <div className="stat"><strong>12</strong><div>Weeks to impact</div></div>
              <div className="stat"><strong>7</strong><div>Enterprise wins</div></div>
              <div className="stat"><strong>$9.4M</strong><div>Net new ARR</div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="testimonials">
          {[
            {
              quote: 'We went from sporadic deals to a disciplined motion the board trusts.',
              name: 'A. Reynolds, CEO',
              company: 'InfraCloud'
            },
            {
              quote: 'The operating cadence finally connects pipeline to executive action.',
              name: 'M. Patel, CRO',
              company: 'DataForge'
            },
            {
              quote: 'Best money we spent post?product?market fit.',
              name: 'J. Kim, Founder',
              company: 'SecOps.io'
            }
          ].map((t) => (
            <div key={t.name} className="card">
              <p className="quote">?{t.quote}?</p>
              <p style={{ marginTop: 8 }}><strong>{t.name}</strong> ? {t.company}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section">
        <div className="grid2">
          <div className="card">
            <span className="kicker">Let?s talk</span>
            <h2>Book a strategy call</h2>
            <p style={{ marginTop: 6 }}>
              Share a bit about your revenue goals and current bottlenecks. We?ll respond within one business day.
            </p>
          </div>
          <div className="card">
            <ContactForm />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div>Apex GTM Partners</div>
        <div>Enterprise sales consulting for B2B CEOs</div>
        <div>? {new Date().getFullYear()}</div>
      </footer>
    </>
  );
}
