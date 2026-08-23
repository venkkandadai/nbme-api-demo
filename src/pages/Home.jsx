function Home() {
  return (
    <main>
      {/* HERO */}
<section className="hero demo-home-hero">
  <div className="home-hero-grid">
    {/* LEFT: MESSAGE */}
    <div className="home-hero-copy">
      <p className="eyebrow">Interactive concept demo</p>

      <h1>
      Get NBME<sup className="registered-mark">®</sup> assessment data into the
      systems you already use.
      </h1>

      <p className="home-lead">
        See how a secure API could replace repeated file downloads with a more
        automated path into your institution&apos;s dashboards and tools.
      </p>

      <button
        className="home-primary-cta"
        onClick={() =>
          document
            .getElementById("workflow-comparison")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        See how it works ↓
      </button>

      <p className="home-concept-note">
        Exploratory concept using entirely synthetic data
      </p>
    </div>

    {/* RIGHT: API VISUAL */}
    <div className="home-hero-visual">
      <div className="hero-data-card hero-data-card-nbme">
        <span>NBME</span>
        <strong>Assessment data</strong>

        <div className="hero-data-lines">
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="hero-data-connection">
        <div className="hero-data-path" />
        <div className="hero-data-packet">
          DATA
        </div>
      </div>

      <div className="hero-api-node">
        <span>Secure</span>
        <strong>API</strong>
      </div>

      <div className="hero-data-connection">
        <div className="hero-data-path" />
        <div className="hero-data-packet hero-data-packet-delay">
          DATA
        </div>
      </div>

      <div className="hero-data-card hero-data-card-school">
        <span>Your institution</span>
        <strong>Your systems</strong>

        <div className="hero-system-preview">
          <div className="hero-system-chart">
            <i style={{ height: "42%" }} />
            <i style={{ height: "65%" }} />
            <i style={{ height: "52%" }} />
            <i style={{ height: "78%" }} />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* TODAY VS API */}
      <section
        className="workflow-comparison-section"
        id="workflow-comparison"
      >
        <p className="section-kicker">A simpler path</p>

        <h2>From NBME assessment results to your systems.</h2>

        <div className="workflow-simple-grid">
          {/* TODAY */}
          <div className="workflow-simple-card">
            <span className="workflow-badge">Today</span>

            <div className="workflow-vertical-flow workflow-continuous-flow">
  <div className="workflow-vertical-step">
    NBME
  </div>

  <div className="workflow-data-path">
    <div className="workflow-data-line"></div>
  </div>

  <div className="workflow-vertical-step">
    MyNBME / files
  </div>

  <div className="workflow-data-path">
    <div className="workflow-data-line"></div>
  </div>

  <div className="workflow-vertical-step">
    Download &amp; prepare data
  </div>

  <div className="workflow-data-path">
    <div className="workflow-data-line"></div>
  </div>

  <div className="workflow-vertical-step">
    Load into your systems
  </div>

  <div className="workflow-continuous-packet workflow-continuous-today">
    DATA
  </div>
</div>
          </div>

          {/* API ENABLED */}
          <div className="workflow-simple-card workflow-simple-api">
            <span className="workflow-badge workflow-badge-api">
              With an API
            </span>

            <div className="workflow-vertical-flow workflow-continuous-flow">
  <div className="workflow-vertical-step">
    NBME
  </div>

  <div className="workflow-data-path workflow-data-path-api">
    <div className="workflow-data-line"></div>
  </div>

  <div className="workflow-vertical-step workflow-api-step">
    Secure API
  </div>

  <div className="workflow-data-path workflow-data-path-api">
    <div className="workflow-data-line"></div>
  </div>

  <div className="workflow-vertical-step">
    Data flows into your systems
  </div>

  <div className="workflow-continuous-packet workflow-continuous-api">
    DATA
  </div>
</div>
          </div>
        </div>

        <div className="workflow-simple-takeaway">
          <strong>Same assessment data. A more automated path to your systems.</strong>

          <span>
            Your institution decides how the data is used in its dashboards,
            platforms, and workflows.
          </span>
        </div>
      </section>

      {/* EXAMPLES */}
      <section className="demo-path-section" id="demo-paths">
        <p className="section-kicker">What could that enable?</p>

        <h2>See two examples.</h2>

        <div className="demo-path-grid">
          {/* STUDENT INSIGHTS */}
          <button
            className="demo-path-card"
            onClick={() => (window.location.hash = "student-insights")}
          >
            <div className="demo-path-number">01</div>

            <div>
              <p className="demo-path-label">
                Student Insights
              </p>

              <h3>
                See the assessment journey over time.
              </h3>

              <p>
                Bring results together to recognize longitudinal patterns.
              </p>

              <span className="demo-path-link">
                Explore student example →
              </span>
            </div>
          </button>

          {/* CURRICULUM INSIGHTS */}
          <button
            className="demo-path-card"
            onClick={() => (window.location.hash = "curriculum-insights")}
          >
            <div className="demo-path-number">02</div>

            <div>
              <p className="demo-path-label">
                Curriculum Insights
              </p>

              <h3>
                See patterns across cohorts.
              </h3>

              <p>
                Bring administrations together to explore content-area
                trends.
              </p>

              <span className="demo-path-link">
                Explore curriculum example →
              </span>
            </div>
          </button>
        </div>

        {/* HOW IT WORKS */}
        <section className="how-it-works" id="how-it-works">
          <p className="section-kicker">
            How it works
          </p>

          <h2>
            NBME data, delivered into your institution&apos;s systems.
          </h2>

          <div className="how-it-works-flow">
            <div className="flow-step">
              <div className="flow-step-number">
                01
              </div>

              <p>NBME</p>

              <h3>
                Assessment data
              </h3>
            </div>

            <div className="flow-connector">
              →
            </div>

            <div className="flow-step">
              <div className="flow-step-number">
                02
              </div>

              <p>Secure delivery</p>

              <h3>
                API
              </h3>
            </div>

            <div className="flow-connector">
              →
            </div>

            <div className="flow-step">
              <div className="flow-step-number">
                03
              </div>

              <p>Your institution</p>

              <h3>
                Your systems
              </h3>
            </div>

            <div className="flow-connector">
              →
            </div>

            <div className="flow-step">
              <div className="flow-step-number">
                04
              </div>

              <p>Your workflows</p>

              <h3>
                Insights
              </h3>
            </div>
          </div>

          <p className="how-it-works-note">
            Illustrative workflow. Final API capabilities and implementation
            may differ.
          </p>
        </section>

        {/* FINAL MESSAGE */}
        <div className="home-bottom-message">
          <p className="section-kicker">
            The idea
          </p>

          <h3>
            NBME provides the structured assessment data. Your institution
            decides what to build with it.
          </h3>
        </div>
      </section>
    </main>
  );
}

export default Home;