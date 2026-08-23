import nbmeLogo from "../assets/nbme_logo.svg";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-brand">
  <img
    src={nbmeLogo}
    alt="NBME"
    className="nbme-logo"
  />
  <span>Assessment Data API</span>
</a>

      <nav className="navbar-links">
      <a
  href="#student-insights"
  onClick={(event) => {
    event.preventDefault();

    if (window.location.hash === "#student-insights") {
      // Briefly navigate away so StudentInsights unmounts
      // and all of its demo state resets.
      window.location.hash = "home";

      setTimeout(() => {
        window.location.hash = "student-insights";
      }, 25);
    } else {
      window.location.hash = "student-insights";
    }
  }}
>
  Student Insights
</a>
        <a href="#curriculum-insights">Curriculum Insights</a>
        <a
  href="#home"
  onClick={(event) => {
    event.preventDefault();

    if (window.location.hash !== "#home") {
      window.location.hash = "home";

      setTimeout(() => {
        document
          .getElementById("how-it-works")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      document
        .getElementById("how-it-works")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }}
>
  How It Works
</a>
      </nav>

      <button
        className="nav-cta"
        onClick={() => (window.location.hash = "interest")}
      >
        I'm Interested
      </button>
    </header>
  );
}

export default Navbar;