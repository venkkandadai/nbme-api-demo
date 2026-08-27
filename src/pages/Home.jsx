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
      Replace repeated file downloads and data preparation with a more automated path into your institution&apos;s systems.
      </p>

      
      <div className="home-pilot-proof">
  <p className="home-pilot-proof-label">
    What we heard from medical schools
  </p>

  <div className="home-pilot-proof-item">
    <p>
      “I'm not having to go to the NBME and pull all the individual reports
      down for hours on end.”
    </p>

    <span>
      Medical school assessment administrator
    </span>
  </div>

  <div className="home-pilot-proof-item">
    <p>
      “It's automating out an entire step... a regular step that we take.”
    </p>

    <span>
      Medical school data / technology leader
    </span>
  </div>

  <small>
    Feedback from early-stage API proof-of-concept participants.
  </small>
</div>

<button
        className="home-primary-cta"
        onClick={() =>
          document
          .getElementById("demo-paths")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        See what this could enable ↓
      </button>

      <p className="home-concept-note">
        Exploratory concept using entirely synthetic data
      </p>

    </div>



    {/* RIGHT: TODAY VS API VISUAL */}
<div className="home-hero-comparison">
  <div className="hero-comparison-header">
    <p>Two paths to your systems</p>
  </div>

  <div className="hero-comparison-grid">
    {/* TODAY */}
    <div className="hero-path hero-path-today">
      <span className="hero-path-badge">
        Today
      </span>

      <div className="hero-path-flow">
        <div className="hero-path-step">
          NBME
        </div>

        <div className="hero-path-connector hero-today-connector-1">
          <div className="hero-path-line" />
          <div className="hero-today-packet">
            DATA
          </div>
        </div>

        <div className="hero-path-step">
          MyNBME
        </div>

        <div className="hero-path-connector hero-today-connector-2">
          <div className="hero-path-line" />
        </div>

        <div className="hero-path-step hero-manual-step">
          <small>MANUAL STEP</small>
          Download files
        </div>

        <div className="hero-path-connector hero-today-connector-3">
          <div className="hero-path-line" />
        </div>

        <div className="hero-path-step hero-manual-step">
          <small>MANUAL STEP</small>
          Prepare data
        </div>

        <div className="hero-path-connector hero-today-connector-4">
          <div className="hero-path-line" />
        </div>

        <div className="hero-path-step hero-manual-step">
          <small>MANUAL STEP</small>
          Load / import
        </div>

        <div className="hero-path-connector hero-today-connector-5">
          <div className="hero-path-line" />
        </div>

        <div className="hero-path-step hero-path-destination">
          Your systems
        </div>
      </div>
    </div>

    {/* API */}
    <div className="hero-path hero-path-api">
      <span className="hero-path-badge hero-path-badge-api">
        With an API
      </span>

      <div className="hero-path-flow">
        <div className="hero-path-step">
          NBME
        </div>

        <div className="hero-path-connector">
          <div className="hero-path-line hero-api-line" />

          <div className="hero-api-packet">
            DATA
          </div>
        </div>

        <div className="hero-path-step hero-path-api-step">
          Secure API
        </div>

        <div className="hero-path-connector">
          <div className="hero-path-line hero-api-line" />
        </div>

        <div className="hero-path-step hero-path-destination hero-api-destination">
          <span>Your systems</span>
          <strong className="hero-arrived-check">✓</strong>
        </div>

        <div className="hero-api-payoff">
  <strong>3 manual steps bypassed</strong>

  <span>
  A more automated path from NBME data to your systems.
  </span>
</div>
      </div>
    </div>
  </div>

{/* PILOT EVIDENCE */}


</div>
  </div>
</section>

      {/* EXAMPLES */}
      <section className="demo-path-section">
      <div id="demo-paths" className="demo-path-anchor">
  <p className="section-kicker">From API to experience</p>

  <h2>See what connected assessment data could enable.</h2>

  <p className="demo-path-intro">
    Data and technology teams could connect NBME assessment data to
    institutional systems. Here are two illustrative examples of experiences
    those systems could support.
  </p>
</div>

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

        

        

        
      </section>
    </main>
  );
}

export default Home;