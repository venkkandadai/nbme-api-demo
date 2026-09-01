import { useEffect, useMemo, useState } from "react";

const HERO_STUDENT_ID = "979166_E00393";

function StudentInsights() {
  const [student, setStudent] = useState(null);
  const [scores, setScores] = useState([]);
  const [probabilityData, setProbabilityData] = useState([]);

  const [showDataPanel, setShowDataPanel] = useState(false);
  const [showJson, setShowJson] = useState(false);
  const [jsonLoading, setJsonLoading] = useState(false);

  const [apiCalled, setApiCalled] = useState(false);
  const [apiLoading, setApiLoading] = useState(false);
  const [showInsight, setShowInsight] = useState(false);
  const [apiPhase, setApiPhase] = useState("request");

  useEffect(() => {
    Promise.all([
      fetch("/data/heroCandidates.json").then((response) => response.json()),
      fetch("/data/heroCandidateScores.json").then((response) =>
        response.json()
      ),
      fetch("/data/probabilityOfPassing.json").then((response) =>
        response.json()
      ),
    ])
      .then(([studentsData, scoresData, probabilityResponse]) => {
        const selectedStudent = studentsData.find(
          (item) => item.examinee_id === HERO_STUDENT_ID
        );

        const selectedScores = scoresData.filter(
          (item) => item.examinee_id === HERO_STUDENT_ID
        );

        const selectedProbabilityData = probabilityResponse.filter(
          (item) => item.examinee_id === HERO_STUDENT_ID
        );

        setStudent(selectedStudent);
        setScores(selectedScores);
        setProbabilityData(selectedProbabilityData);
      })
      .catch((error) =>
        console.error("Error loading student insight data:", error)
      );
  }, []);

  useEffect(() => {
  if (!apiLoading) return;

  const timer = setTimeout(() => {
    document
      .getElementById("api-call-animation")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  }, 200);

  return () => clearTimeout(timer);
}, [apiLoading, apiPhase]);

useEffect(() => {
  if (!apiCalled) return;

  const timer = setTimeout(() => {
    document
      .getElementById("api-use-data")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
  }, 800);

  return () => clearTimeout(timer);
}, [apiCalled]);



  

  const cbseScores = useMemo(() => {
    return scores
      .filter(
        (item) =>
          item.cat_desc === "Total Test" &&
          item.exam_name_long === "Comprehensive Basic Science Exam"
      )
      .sort((a, b) => new Date(a.test_date) - new Date(b.test_date));
  }, [scores]);

  const latestCbseSubscores = useMemo(() => {
    if (!cbseScores.length) return [];
  
    const latestCbse = cbseScores[cbseScores.length - 1];
  
    return scores
      .filter(
        (item) =>
          item.exam_name_long === "Comprehensive Basic Science Exam" &&
          item.order_id === latestCbse.order_id &&
          item.cat_desc !== "Total Test" &&
          item.cat_score_val !== null &&
          item.cat_score_val !== undefined
      )
      .sort((a, b) => a.cat_score_val - b.cat_score_val);
  }, [scores, cbseScores]);


  const step1Probabilities = useMemo(() => {
    return probabilityData
      .filter((item) => item.tgt_exam_acronym === "STEP1")
      .sort((a, b) => new Date(a.test_date) - new Date(b.test_date));
  }, [probabilityData]);

  const handleApiCall = () => {
    setApiLoading(true);
    setApiCalled(false);
    setShowInsight(false);
    setShowJson(false);
    setApiPhase("request");
  
    // Request: institution → API → NBME
    setTimeout(() => {
      setApiPhase("response");
    }, 3000);
  
    // Response complete
    setTimeout(() => {
      setApiLoading(false);
      setApiCalled(true);
    }, 8000);
  };
  
  const handleGenerateInsight = () => {
    setShowInsight(true);
  
    setTimeout(() => {
      document
        .getElementById("generated-student-insight")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 50);
  };
  
  
  const handleJsonReveal = () => {
    if (showJson) {
      setShowJson(false);
      return;
    }

    setJsonLoading(true);

    setTimeout(() => {
      setJsonLoading(false);
      setShowJson(true);
    }, 700);
  };

  if (!student) {
    return (
      <main className="student-insights-page kelly-student-page">
  <p className="kelly-page-loading">Loading student example...</p>
</main>
    );
  }

  const firstCbseScore = cbseScores[0];
  const latestCbseScore = cbseScores[cbseScores.length - 1];

  const firstProbability = step1Probabilities[0];
  const latestProbability =
    step1Probabilities[step1Probabilities.length - 1];

  const cbseChange =
    firstCbseScore && latestCbseScore
      ? latestCbseScore.cat_score_val - firstCbseScore.cat_score_val
      : null;

      const illustrativeApiResponse = {
        examinee_id: HERO_STUDENT_ID,
      
        assessment_results: cbseScores.map((score) => {
          const probability = step1Probabilities.find(
            (item) => item.order_id === score.order_id
          );
      
          return {
            assessment: score.exam_name_long,
            test_date: score.test_date,
            score_type: score.cat_score_type,
            score: score.cat_score_val,
            step_1_probability_of_passing:
              probability?.tgt_exam_prob_pass ?? null,
          };
        }),
      
        reporting_categories: latestCbseSubscores
          .slice(0, 5)
          .map((subscore) => ({
            assessment: subscore.exam_name_long,
            test_date: subscore.test_date,
            reporting_category: subscore.cat_desc,
            score_type: subscore.cat_score_type,
            score: subscore.cat_score_val,
          })),
      
        count: {
          assessment_results: cbseScores.length,
          reporting_categories: Math.min(latestCbseSubscores.length, 5),
        },
      };

  return (
    <main className="student-insights-page kelly-student-page">
      <section className="student-insights-intro">
  <p className="eyebrow">Student Insights</p>

  <h1>See how assessment data becomes an insight.</h1>

  <p className="student-insights-lead">
    Start by retrieving structured NBME assessment data, then see one
    example of how an institution's systems could use those records.
  </p>
</section>

      <section className="api-first-demo">
  <div className="api-first-header">
    <div className="api-step-number">1</div>

    <div>
      <p className="student-label">Get the data</p>
      <h2>Retrieve this student's assessment results.</h2>

      <p>
      Here, an institutional system requests this student's assessment data from NBME through the API.
      </p>
    </div>
  </div>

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
    <span className="api-client-tab active">Params</span>
    <span className="api-client-tab">Headers</span>
  </div>

  <div className="api-client-param-table">
    <div className="api-client-param-header">
      <span>KEY</span>
      <span>VALUE</span>
    </div>

    <div className="api-client-param-row">
      <code>examinee_id</code>
      <code>{HERO_STUDENT_ID}</code>
    </div>
  </div>
</div>

<p className="api-demo-note api-first-note">
  Illustrative endpoint and response structure for demonstration purposes.
</p>

{apiLoading && (
  <div
    className="api-call-animation"
    id="api-call-animation"
  >
    <p className="student-label">
      {apiPhase === "request"
        ? "Requesting data"
        : "Receiving data"}
    </p>

    <div
      className={`api-animation-flow ${
        apiPhase === "response" ? "api-response-flow" : ""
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
        ? "Requesting assessment data from NBME..."
        : "Structured assessment data received..."}
    </div>
    {apiPhase === "response" && (
  <div className="api-stream-preview">
    <div className="api-stream-header">
      <span className="status-dot" />
      <span>Illustrative response preview</span>
    </div>

    <div className="api-stream-code">
      <div className="api-stream-line api-stream-line-1">
        {"{"}
      </div>

      <div className="api-stream-line api-stream-line-2">
        &nbsp;&nbsp;"data": [
      </div>

      {cbseScores.map((score, index) => {
        const probability = step1Probabilities.find(
          (item) => item.order_id === score.order_id
        );

        return (
          <div
            className={`api-stream-line api-stream-record api-stream-record-${
              index + 1
            }`}
            key={`stream-${score.order_id}`}
          >
            &nbsp;&nbsp;&nbsp;&nbsp;
            {`{"test_date":"${score.test_date}","cbse_score":${
              score.cat_score_val
            },"step_1_readiness":${
              probability?.tgt_exam_prob_pass ?? null
            }}${index < cbseScores.length - 1 ? "," : ""}`}
          </div>
        );
      })}

      <div className="api-stream-line api-stream-line-end-1">
        &nbsp;&nbsp;],
      </div>

      <div className="api-stream-line api-stream-line-end-2">
        &nbsp;&nbsp;"count": {cbseScores.length}
      </div>

      <div className="api-stream-line api-stream-line-end-3">
        {"}"}
      </div>
    </div>
  </div>
)}
  </div>
)}

{apiCalled && (
  <div className="api-client-response">
    <div className="api-client-response-meta">
      <div className="api-client-status">
        <span className="status-dot" />
        <strong>200 OK</strong>
      </div>

      <div className="api-client-response-details">
        <span>184 ms</span>

        <span>
          {cbseScores.length +
            Math.min(latestCbseSubscores.length, 5)}{" "}
          records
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
      <span className="api-client-format">JSON</span>
    </div>

    <pre className="api-client-json">
      {JSON.stringify(illustrativeApiResponse, null, 2)}
    </pre>

    <div
  className="api-to-insight-transition"
  id="api-use-data"
>
  <div className="api-step-number">2</div>

      <div>
        <p className="student-label">
          Use the data
        </p>

        <h3>
          What could your institution&apos;s systems do with these records?
        </h3>

        <p>
          The API delivers structured data. Your institution&apos;s dashboards,
          platforms, and analytics tools determine how to display and use it.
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
      
        {showInsight && (
        <section
            className="student-insight-card generated-insight"
            id="generated-student-insight"
        >
        <div className="student-profile-row">
          <div>
            <p className="student-label">Synthetic student example</p>

            <h2>{student.examinee_name}</h2>

            <p className="student-meta">
              {student.assessment_takes} assessment takes
              <span>•</span>
              {student.distinct_assessments} distinct assessments
            </p>
          </div>

          <div className="synthetic-badge">Synthetic data</div>
        </div>

        <div className="insight-divider" />

        <div className="clinical-story">
          <div className="clinical-story-header">
            <div>
              <p className="student-label">
                Comprehensive Basic Science Exam
              </p>

              <h3>CBSE performance over time</h3>
            </div>

            {cbseChange !== null && (
              <div className="change-badge">
                +{cbseChange} points
              </div>
            )}
          </div>

          <div className="student-chart">
  <svg
    viewBox="0 0 1000 360"
    role="img"
    aria-label="CBSE performance over time"
  >
    {/* Horizontal grid lines */}
    {[20, 40, 60, 80, 100].map((value) => {
      const y = 285 - (value / 100) * 220;

      return (
        <g key={value}>
          <line
            x1="80"
            y1={y}
            x2="940"
            y2={y}
            className="student-chart-grid"
          />

          <text
            x="58"
            y={y + 5}
            textAnchor="end"
            className="student-chart-axis-label"
          >
            {value}
          </text>
        </g>
      );
    })}

    {/* Y-axis label */}
    <text
      x="80"
      y="35"
      className="student-chart-title"
    >
      CBSE Score (EPC)
    </text>

    {/* Trend line */}
    <polyline
      points={cbseScores
        .map((score, index) => {
          const x =
            160 +
            (index / (cbseScores.length - 1)) * 700;

          const y =
            285 - (score.cat_score_val / 100) * 220;

          return `${x},${y}`;
        })
        .join(" ")}
      className="student-chart-line"
    />

    {/* Points */}
    {cbseScores.map((score, index) => {
      const x =
        160 +
        (index / (cbseScores.length - 1)) * 700;

      const y =
        285 - (score.cat_score_val / 100) * 220;

      return (
        <g key={score.order_id}>
          <line
            x1={x}
            y1={y}
            x2={x}
            y2="285"
            className="student-chart-guide"
          />

          <circle
            cx={x}
            cy={y}
            r="28"
            className="student-chart-point"
          />

          <text
            x={x}
            y={y + 8}
            textAnchor="middle"
            className="student-chart-point-label"
          >
            {score.cat_score_val}
          </text>

          <text
            x={x}
            y="320"
            textAnchor="middle"
            className="student-chart-date"
          >
            {new Date(score.test_date).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </text>
        </g>
      );
    })}
  </svg>
</div>
        </div>

        {latestCbseSubscores.length > 0 && (
  <section className="student-subscore-section">
    <div className="student-subscore-header">
      <div>
        <p className="student-label">Content-area performance</p>

        <h3>Areas that may warrant closer review</h3>

        <p>
          Five lower-scoring areas from Ty&apos;s latest Comprehensive Basic
          Science Exam.
        </p>
      </div>

      <span className="student-subscore-date">
        {new Date(latestCbseScore.test_date).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric",
        })}
      </span>
    </div>

    <div className="student-subscore-list">
        {latestCbseSubscores.slice(0, 5).map((subscore) => {
        const value = Number(subscore.cat_score_val);
        const boundedValue = Math.max(0, Math.min(100, value));

        return (
          <div
            className="student-subscore-row"
            key={`${subscore.order_id}-${subscore.cat_desc}`}
          >
            <div className="student-subscore-name">
              {subscore.cat_desc}
            </div>

            <div className="student-subscore-track">
              <div
                className="student-subscore-fill"
                style={{ width: `${boundedValue}%` }}
              />
            </div>

            <div className="student-subscore-value">
              {value}
            </div>
          </div>
        );
      })}
    </div>

    <p className="student-subscore-note">
    Lower scores across reporting categories can help identify areas for further review; they should be interpreted alongsidethe student&apos;s broader
      assessment history and other available information.
    </p>
  </section>
)}

        <div className="student-metric-grid">
          <div className="student-metric">
            <p>CBSE performance</p>

            <div className="metric-value">
              {firstCbseScore?.cat_score_val} →{" "}
              {latestCbseScore?.cat_score_val}
            </div>

            <span>
              Across repeated Comprehensive Basic Science Exams
            </span>
          </div>

          <div className="student-metric">
            <p>Step 1 readiness example</p>

            <div className="metric-value">
              {firstProbability
                ? `${Math.round(firstProbability.tgt_exam_prob_pass)}%`
                : "—"}{" "}
              →{" "}
              {latestProbability
                ? `${Math.round(latestProbability.tgt_exam_prob_pass)}%`
                : "—"}
            </div>

            <span>
              Synthetic probability of passing Step 1
            </span>
          </div>
        </div>

        <div className="insight-callout">
          <p className="student-label">
            What this could help reveal
          </p>

          <h3>
          Repeated CBSE results show a clear upward pattern alongside a higher synthetic Step 1 readiness signal.
          </h3>

          <p>
            Bringing results together over time can make longitudinal patterns
            easier to recognize and give educators a more complete view of a
            student's assessment history.
          </p>
        </div>

        

        <p className="student-disclaimer">
          All student information, scores, and outcomes shown in this
          demonstration are synthetic. Probability of Passing values are
          provided solely to illustrate functionality and do not represent
          operational NBME probability models, passing standards, or actual
          examinee outcomes.
        </p>
      </section>
      )}
    </main>
  );
}

export default StudentInsights;