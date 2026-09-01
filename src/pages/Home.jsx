import { useState } from "react";

function Home() {
  const [animationsPaused, setAnimationsPaused] = useState(false);
  return (
    <main>
      {/* HERO */}
<section className="kelly-home-hero">
  <div className="kelly-home-grid">

    {/* LEFT: MESSAGE + PILOT EVIDENCE */}
    <div className="kelly-home-copy">
      

      <h1>
        Get NBME<sup className="registered-mark">®</sup> assessment data into
        the systems you already use.
      </h1>

      <p className="kelly-home-lead">
        Replace repeated file downloads and data preparation with a more
        automated path into your institution&apos;s systems.
      </p>

      <div className="kelly-pilot-quotes">
        <div className="kelly-pilot-quote">
          <p>
            “I'm not having to go to the NBME and pull all the individual
            reports down for hours on end.”
          </p>
          <span>
            Medical school assessment administrator
          </span>
        </div>

        <div className="kelly-pilot-quote">
          <p>
            “It's automating out an entire step... a regular step that we take.”
          </p>
          <span>
            Medical school data / technology leader
          </span>
        </div>
      </div>
    </div>

    {/* RIGHT: WORKFLOW COMPARISON */}
    <div
      className={
        animationsPaused
          ? "kelly-workflow-panel animations-paused"
          : "kelly-workflow-panel"
      }
    >
      <div className="kelly-workflow-toolbar">
        <span>Two paths to your systems</span>

        <button
          type="button"
          className="kelly-pause-button"
          onClick={() => setAnimationsPaused((paused) => !paused)}
        >
          {animationsPaused ? "▶ Resume" : "Ⅱ Pause"}
        </button>
      </div>

      <div className="kelly-workflow-grid">

        {/* TODAY */}
        <div className="kelly-workflow-column">
          <p className="kelly-workflow-heading">
            Today's manual process
          </p>

          <div className="kelly-workflow-list kelly-workflow-list-manual">

            <div className="kelly-workflow-row">
              <span>1</span>
              <strong>NBME</strong>
            </div>

            <div className="kelly-workflow-row">
              <span>2</span>
              <strong>MyNBME</strong>
            </div>

            <div className="kelly-workflow-row">
              <span>3</span>
              <strong>Download files</strong>
            </div>

            <div className="kelly-workflow-row">
              <span>4</span>
              <strong>Prepare data</strong>
            </div>

            <div className="kelly-workflow-row">
              <span>5</span>
              <strong>Load / import</strong>
            </div>

            <div className="kelly-workflow-row">
              <span>6</span>
              <strong>Your systems</strong>
            </div>

            <div className="kelly-manual-animation-track">
              <div className="kelly-manual-animation-dot" />
            </div>
          </div>
        </div>

        {/* API ENABLED */}
        <div className="kelly-workflow-column kelly-workflow-column-api">
          <p className="kelly-workflow-heading">
            API-enabled process
          </p>

          <div className="kelly-workflow-list kelly-workflow-list-api">

  <div className="kelly-workflow-row">
    <span>1</span>
    <strong>NBME</strong>
  </div>

  <div className="kelly-workflow-row">
    <span>2</span>
    <strong>Secure API</strong>
  </div>

  <div className="kelly-workflow-row">
    <span>3</span>
    <strong>Your systems</strong>
  </div>

  <div className="kelly-api-animation-track">
    <div className="kelly-api-animation-dot" />
  </div>
</div>

          <div className="kelly-api-payoff">
            <strong>A more automated path</strong>
            <p>
              Fewer repeated steps between NBME assessment data and your
              institution&apos;s systems.
            </p>
          </div>
        </div>

      </div>

      <p className="kelly-workflow-note">
        Feedback from early-stage API proof-of-concept participants.
        Exploratory concept using entirely synthetic data.
      </p>
    </div>
  </div>
</section>

     
    </main>
  );
}

export default Home;