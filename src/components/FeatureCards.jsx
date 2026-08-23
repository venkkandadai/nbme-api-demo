const features = [
    {
      title: "View Insights",
      description:
        "Explore school-level dashboards, student trends, and assessment performance views.",
      icon: "📊",
    },
    {
      title: "Integrate Systems",
      description:
        "See how assessment data can flow into an LMS, data warehouse, or analytics platform.",
      icon: "🔌",
    },
    {
      title: "Ask Questions",
      description:
        "Preview how AI-enabled workflows could help educators identify patterns and support students.",
      icon: "🤖",
    },
    {
      title: "Explore the API",
      description:
        "Inspect sample endpoints, parameters, and JSON responses using synthetic demo data.",
      icon: "🧑‍💻",
    },
  ];
  
  function FeatureCards() {
    return (
      <section className="feature-section">
        <p className="section-kicker">Choose a demo path</p>
        <h2>How would your institution use assessment data?</h2>
  
        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }
  
  export default FeatureCards;