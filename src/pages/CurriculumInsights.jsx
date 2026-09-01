import { useEffect, useMemo, useState } from "react";

const SCHOOL_ID = "979166";

function CurriculumInsights() {
  const [curriculumData, setCurriculumData] = useState([]);

  const [apiCalled, setApiCalled] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [apiPhase, setApiPhase] = useState("request");
  const [showInsight, setShowInsight] = useState(false);

  useEffect(() => {
    fetch("/data/curriculumSummary.json")
      .then((response) => response.json())
      .then((data) => {
        setCurriculumData(data);
      })
      .catch((error) =>
        console.error("Error loading curriculum insight data:", error)
      );
  }, []);

  /*
   * Keep the API animation fully visible while it runs.
   */
  useEffect(() => {
    if (!apiLoading) return;

    const timer = setTimeout(() => {
      document
        .getElementById("curriculum-api-call-animation")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
    }, 200);

    return () => clearTimeout(timer);
  }, [apiLoading, apiPhase]);

  /*
   * After the completed JSON response appears,
   * guide the visitor to Step 2.
   */
  useEffect(() => {
    if (!apiCalled) return;

    const timer = setTimeout(() => {
      document
        .getElementById("curriculum-use-data")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
    }, 800);

    return () => clearTimeout(timer);
  }, [apiCalled]);

  /*
   * All CBSE EPC reporting-category records.
   */
  const cbseRecords = useMemo(() => {
    return curriculumData
      .filter(
        (item) =>
          item.school_id === SCHOOL_ID &&
          item.exam_acronym === "BASIC" &&
          item.exam_name_long === "Comprehensive Basic Science Exam" &&
          item.cat_score_type === "EPC"
      )
      .sort((a, b) => new Date(a.test_date) - new Date(b.test_date));
  }, [curriculumData]);

  /*
   * Build one summary point per CBSE administration.
   *
   * IMPORTANT:
   * The source file contains reporting-category means,
   * not an overall "Total Test" EPC value.
   *
   * Therefore this chart uses the arithmetic mean of the
   * reporting-category means for each administration.
   */
  const cbseAdministrations = useMemo(() => {
    const grouped = {};

    cbseRecords.forEach((record) => {
      const key = `${record.admin_id}-${record.test_date}`;

      if (!grouped[key]) {
        grouped[key] = {
          admin_id: record.admin_id,
          order_id: record.order_id,
          test_date: record.test_date,
          n_examinees: record.n_examinees,
          scores: [],
        };
      }

      grouped[key].scores.push(Number(record.mean_score));
    });

    return Object.values(grouped)
      .map((administration) => ({
        ...administration,
        category_count: administration.scores.length,
        avg_reporting_epc:
          administration.scores.reduce((sum, value) => sum + value, 0) /
          administration.scores.length,
      }))
      .sort((a, b) => new Date(a.test_date) - new Date(b.test_date));
  }, [cbseRecords]);

  const latestAdministration =
  cbseAdministrations[cbseAdministrations.length - 1];

const priorAdministration =
  cbseAdministrations.length > 1
    ? cbseAdministrations[cbseAdministrations.length - 2]
    : null;

const firstAdministration = cbseAdministrations[0];

  /*
   * Reporting-category performance for the latest CBSE administration.
   */
  const latestReportingCategories = useMemo(() => {
    if (!latestAdministration) return [];

    return cbseRecords
      .filter(
        (item) =>
          item.admin_id === latestAdministration.admin_id &&
          item.test_date === latestAdministration.test_date
      )
      .sort((a, b) => Number(a.mean_score) - Number(b.mean_score));
  }, [cbseRecords, latestAdministration]);

  const lowestFiveCategories = latestReportingCategories.slice(0, 5);

  /*
   * We only show a representative subset in the API response
   * so the JSON remains readable in a booth demo.
   */
  const illustrativeApiResponse = useMemo(() => {
    return {
      institution_id: SCHOOL_ID,
      assessment: "Comprehensive Basic Science Exam",
      score_type: "EPC",
      administrations: cbseAdministrations.slice(-6).map((item) => ({
        administration_id: item.admin_id,
        test_date: item.test_date,
        n_examinees: item.n_examinees,
        reporting_categories: cbseRecords
          .filter(
            (record) =>
              record.admin_id === item.admin_id &&
              record.test_date === item.test_date
          )
          .slice(0, 5)
          .map((record) => ({
            reporting_category: record.cat_desc,
            mean_epc: Number(record.mean_score),
          })),
      })),
      count: cbseRecords.length,
    };
  }, [cbseAdministrations, cbseRecords]);

  const handleApiCall = () => {
    setApiLoading(true);
    setApiCalled(false);
    setShowInsight(false);
    setApiPhase("request");

    /*
     * Request:
     * institution → API → NBME
     */
    setTimeout(() => {
      setApiPhase("response");
    }, 3000);

    /*
     * Response complete.
     */
    setTimeout(() => {
      setApiLoading(false);
      setApiCalled(true);
    }, 8000);
  };

  const handleGenerateInsight = () => {
    setShowInsight(true);

    setTimeout(() => {
      document
        .getElementById("generated-curriculum-insight")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  };

  /*
   * Chart geometry.
   */
  const chartWidth = 920;
  const chartHeight = 360;

  const chartLeft = 70;
  const chartRight = 40;
  const chartTop = 35;
  const chartBottom = 70;

  const plotWidth = chartWidth - chartLeft - chartRight;
  const plotHeight = chartHeight - chartTop - chartBottom;

  const visibleAdministrations = cbseAdministrations.slice(-8);

  const chartScores = visibleAdministrations.map(
    (item) => item.avg_reporting_epc
  );

  const minScore =
    chartScores.length > 0
      ? Math.floor(Math.min(...chartScores) / 5) * 5 - 5
      : 55;

  const maxScore =
    chartScores.length > 0
      ? Math.ceil(Math.max(...chartScores) / 5) * 5 + 5
      : 75;

  const scoreRange = Math.max(maxScore - minScore, 1);

  const chartPoints = visibleAdministrations.map((item, index) => {
    const x =
      visibleAdministrations.length === 1
        ? chartLeft + plotWidth / 2
        : chartLeft +
          (index / (visibleAdministrations.length - 1)) * plotWidth;

    const y =
      chartTop +
      ((maxScore - item.avg_reporting_epc) / scoreRange) * plotHeight;

    return {
      ...item,
      x,
      y,
    };
  });

  const polylinePoints = chartPoints
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const yTicks = Array.from({ length: 5 }, (_, index) => {
    return minScore + (index * scoreRange) / 4;
  }).reverse();

  if (!curriculumData.length) {
    return (
      <main className="curriculum-insights-page kelly-curriculum-page">
  <p className="kelly-page-loading">Loading curriculum example...</p>
</main>
    );
  }

  return (
    <main className="curriculum-insights-page kelly-curriculum-page">
      {/* INTRO */}
      <section className="curriculum-insights-intro">
        <p className="eyebrow">Curriculum Insights</p>

        <h1>See how assessment data becomes a curriculum-level view.</h1>

        <p className="curriculum-insights-lead">
          Start by retrieving structured CBSE data, then see one example of how
          an institution&apos;s systems could turn those records into
          longitudinal cohort-level insights.
        </p>
      </section>

      {/* STEP 1: GET THE DATA */}
      <section className="api-first-demo">
        <div className="api-first-header">
          <div className="api-step-number">1</div>

          <div>
            <p className="student-label">Get the data</p>

            <h2>Retrieve your institution&apos;s CBSE results.</h2>

            <p>
              Here, an institutional system requests CBSE assessment data from
              NBME through the API.
            </p>
          </div>
        </div>

        {/* POSTMAN-LIKE REQUEST */}
        <div className="api-client">
          <div className="api-client-request-row">
            <span className="http-method">GET</span>

            <div className="api-client-url">
              /assessment-results
            </div>

            <button
  className="api-client-send"
  onClick={handleApiCall}
  disabled={apiLoading}
>
  {apiLoading ? (
    "Sending..."
  ) : (
    <>
      <span>Click to "Send"</span>
      <span className="send-arrow" aria-hidden="true">
        →
      </span>
    </>
  )}
</button>
          </div>

          <div className="api-client-tabs">
            <span className="api-client-tab active">
              Params
            </span>

            <span className="api-client-tab">
              Headers
            </span>
          </div>

          <div className="api-client-param-table">
            <div className="api-client-param-header">
              <span>KEY</span>
              <span>VALUE</span>
            </div>

            <div className="api-client-param-row">
              <code>institution_id</code>
              <code>{SCHOOL_ID}</code>
            </div>

            <div className="api-client-param-row">
              <code>assessment</code>
              <code>Comprehensive Basic Science Exam</code>
            </div>
          </div>
        </div>

        <p className="api-demo-note api-first-note">
          Illustrative endpoint and response structure for demonstration
          purposes.
        </p>

        {/* REQUEST / RESPONSE ANIMATION */}
        {apiLoading && (
          <div
            className="api-call-animation"
            id="curriculum-api-call-animation"
          >
            <p className="student-label">
              {apiPhase === "request"
                ? "Requesting data"
                : "Receiving data"}
            </p>

            <div
              className={`api-animation-flow ${
                apiPhase === "response"
                  ? "api-response-flow"
                  : ""
              }`}
            >
              <div className="api-animation-node">
                <span>Your institution</span>
                <strong>Your systems</strong>
              </div>

              <div className="api-animation-connection">
                <div className="api-animation-line" />

                <div className="api-animation-packet">
                  {apiPhase === "request" ? "→" : "←"}
                </div>
              </div>

              <div className="api-animation-node api-animation-api">
                <span>Secure delivery</span>
                <strong>API</strong>
              </div>

              <div className="api-animation-connection">
                <div className="api-animation-line" />

                <div className="api-animation-packet api-animation-packet-delay">
                  {apiPhase === "request" ? "→" : "←"}
                </div>
              </div>

              <div className="api-animation-node">
                <span>NBME</span>
                <strong>Assessment data</strong>
              </div>
            </div>

            <div className="api-animation-status">
              <span className="loading-dot" />

              {apiPhase === "request"
                ? "Requesting CBSE assessment data from NBME..."
                : "Structured CBSE data received..."}
            </div>

            {/* ANIMATED JSON PREVIEW */}
            {apiPhase === "response" && (
              <div className="api-stream-preview">
                <div className="api-stream-header">
                  <span className="status-dot" />

                  <span>
                    Illustrative response preview
                  </span>
                </div>

                <div className="api-stream-code">
                  <div className="api-stream-line api-stream-line-1">
                    {"{"}
                  </div>

                  <div className="api-stream-line api-stream-line-2">
                    &nbsp;&nbsp;"institution_id": "{SCHOOL_ID}",
                  </div>

                  <div className="api-stream-line api-stream-line-3">
                    &nbsp;&nbsp;"assessment": "Comprehensive Basic Science Exam",
                  </div>

                  <div className="api-stream-line api-stream-line-4">
                    &nbsp;&nbsp;"administrations": [
                  </div>

                  {cbseAdministrations
                    .slice(-3)
                    .map((administration, index) => (
                      <div
                        className={`api-stream-line api-stream-line-${
                          index + 5
                        }`}
                        key={`stream-${administration.admin_id}`}
                      >
                        &nbsp;&nbsp;&nbsp;&nbsp;
                        {"{"}
                        "test_date": "{administration.test_date}",
                        "n_examinees": {administration.n_examinees}
                        {"}"}
                        {index < 2 ? "," : ""}
                      </div>
                    ))}

                  <div className="api-stream-line api-stream-line-8">
                    &nbsp;&nbsp;]
                  </div>

                  <div className="api-stream-line api-stream-line-9">
                    {"}"}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* COMPLETED API RESPONSE */}
        {apiCalled && (
          <div className="api-client-response">
            <div className="api-client-response-meta">
              <div className="api-client-status">
                <span className="status-dot" />
                <strong>200 OK</strong>
              </div>

              <div className="api-client-response-details">
                <span>212 ms</span>

                <span>
                  {cbseRecords.length} records
                </span>
              </div>
            </div>

            <div className="api-client-response-tabs">
              <span className="api-client-response-tab active">
                Body
              </span>

              <span className="api-client-response-tab">
                Headers
              </span>
            </div>

            <div className="api-client-body-toolbar">
              <span>Pretty</span>
              <span className="api-client-format">
                JSON
              </span>
            </div>

            <pre className="api-client-json">
              {JSON.stringify(
                illustrativeApiResponse,
                null,
                2
              )}
            </pre>

            {/* STEP 2 */}
            <div
              className="api-to-insight-transition"
              id="curriculum-use-data"
            >
              <div className="api-step-number">2</div>

              <div>
                <p className="student-label">
                  Use the data
                </p>

                <h3>
                  What could your institution&apos;s systems build from these
                  records?
                </h3>

                <p>
                  Your systems could aggregate CBSE results across
                  administrations to explore longitudinal performance and
                  reporting-category patterns.
                </p>
              </div>
            </div>

            <button
              className="generate-insight-button"
              onClick={handleGenerateInsight}
            >
              See what your systems could build from these records ↓
            </button>
          </div>
        )}
      </section>

      {/* GENERATED CURRICULUM INSIGHT */}
      {showInsight && (
        <section
          className="curriculum-insight-card generated-insight"
          id="generated-curriculum-insight"
        >
          <div className="curriculum-card-header">
            <div>
              <p className="student-label">
                Synthetic institution example
              </p>

              <h2>Generic Medical School A</h2>

              <p className="curriculum-assessment-name">
                Comprehensive Basic Science Exam
              </p>
            </div>

            <span className="synthetic-pill">
              Synthetic data
            </span>
          </div>

          {/* PRIMARY TREND */}
          <div className="curriculum-insight-section">
            <p className="student-label">
              Performance over time
            </p>

            <h3>
            CBSE performance across recent administrations
            </h3>

            <p className="curriculum-chart-description">
              Average EPC across CBSE reporting categories for each
              administration.
            </p>

            <div className="student-chart curriculum-cbse-chart">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                role="img"
                aria-label="Average CBSE reporting-category EPC performance across administrations"
              >
                {/* Y GRID */}
                {yTicks.map((tick) => {
                  const y =
                    chartTop +
                    ((maxScore - tick) / scoreRange) *
                      plotHeight;

                  return (
                    <g key={`tick-${tick}`}>
                      <line
                        className="student-chart-grid"
                        x1={chartLeft}
                        x2={chartWidth - chartRight}
                        y1={y}
                        y2={y}
                      />

                      <text
                        className="student-chart-axis-label"
                        x={chartLeft - 14}
                        y={y + 4}
                        textAnchor="end"
                      >
                        {tick.toFixed(0)}
                      </text>
                    </g>
                  );
                })}

                {/* TREND LINE */}
                <polyline
                  className="student-chart-line"
                  points={polylinePoints}
                />

                {/* POINTS */}
                {chartPoints.map((point, index) => {
                  

                  return (
                    <g key={`point-${point.admin_id}`}>
                      <circle
                        className="student-chart-point"
                        cx={point.x}
                        cy={point.y}
                        r="8"
                      />

                      <text
                        className="curriculum-chart-score"
                        x={point.x}
                        y={point.y - 16}
                        textAnchor="middle"
                      >
                        {point.avg_reporting_epc.toFixed(1)}
                      </text>

                      <>
                      <text
  className="student-chart-date"
  x={point.x}
  y={chartHeight - 34}
  textAnchor="middle"
>
  {new Date(point.test_date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })}
</text>

  <text
    className="curriculum-chart-n"
    x={point.x}
    y={chartHeight - 14}
    textAnchor="middle"
  >
    n={point.n_examinees}
  </text>
</>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="curriculum-method-note">
            Average EPC shown here is the arithmetic mean of CBSE reporting-category means within each administration.
            </p>
          </div>

          {/* SUMMARY CARDS */}
          {latestAdministration && firstAdministration && (
            <div className="curriculum-summary-grid">
              <div className="curriculum-summary-card">
  <span>Latest average EPC</span>

  <strong>
    {latestAdministration.avg_reporting_epc.toFixed(1)}
  </strong>

  {priorAdministration && (
    <div className="curriculum-prior-comparison">
      <span>Prior administration</span>

      <strong>
        {priorAdministration.avg_reporting_epc.toFixed(1)}
      </strong>
    </div>
  )}
</div>

              <div className="curriculum-summary-card">
                <span>Latest cohort</span>

                <strong>
                  {latestAdministration.n_examinees}
                </strong>

                <small>
                  Examinees
                </small>
              </div>

              <div className="curriculum-summary-card">
                <span>Administrations</span>

                <strong>
                  {cbseAdministrations.length}
                </strong>

                <small>
                Available across the full dataset
                </small>
              </div>
            </div>
          )}

          {/* REPORTING CATEGORY DETAIL */}
          <div className="curriculum-category-section">
            <div className="curriculum-category-heading">
              <div>
                <p className="student-label">
                  Latest administration
                </p>

                <h3>
                  Reporting categories that may warrant closer review
                </h3>
              </div>

              {latestAdministration && (
                <span>
                  {new Date(
                    latestAdministration.test_date
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              )}
            </div>

            <div className="curriculum-category-list">
              {lowestFiveCategories.map((category) => (
                <div
                  className="curriculum-category-row"
                  key={`latest-${category.cat_desc}`}
                >
                  <div className="curriculum-category-label">
                    <span>
                      {category.cat_desc}
                    </span>

                    <small>
                      Mean EPC
                    </small>
                  </div>

                  <div className="curriculum-category-bar-track">
                    <div
                      className="curriculum-category-bar"
                      style={{
                        width: `${Math.max(
                          10,
                          Number(category.mean_score)
                        )}%`,
                      }}
                    />
                  </div>

                  <strong>
                    {Number(category.mean_score).toFixed(1)}
                  </strong>
                </div>
              ))}
            </div>
          </div>

          {/* INTERPRETATION */}
          <div className="curriculum-insight-callout">
            <p className="student-label">
              Pattern to explore
            </p>

            <h3>
            These results can help identify patterns for closer review.
            </h3>

            <p>
              Several reporting categories are lower relative to other areas
              in the latest administration. Reviewing these results alongside
              prior administrations could help faculty identify persistent or
              emerging patterns that warrant further investigation.
            </p>
          </div>

          <p className="curriculum-disclaimer">
            Illustrative curriculum-level interpretation using synthetic data.
            Assessment results alone do not establish why performance patterns
            occur.
          </p>
        </section>
      )}
    </main>
  );
}

export default CurriculumInsights;