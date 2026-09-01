import { useEffect, useState } from "react";
import nbmeLogo from "../assets/nbme_logo.svg";

function Navbar({ onInterestClick }) {
  const getCurrentPage = () =>
    window.location.hash.replace("#", "") || "home";

  const [currentPage, setCurrentPage] = useState(getCurrentPage);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getCurrentPage());
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navigate = (page) => {
    if (page === currentPage) return;

    // Move the segmented-control highlight first.
    setCurrentPage(page);

    // Then switch the actual view after the animation has started.
    setTimeout(() => {
      window.location.hash = page;
    }, 260);
  };

  return (
    <>
      <header className="demo-topbar">
        <a
          href="#home"
          className="demo-brand"
          onClick={(event) => {
            event.preventDefault();
            navigate("home");
          }}
        >
          <img
            src={nbmeLogo}
            alt="NBME"
            className="demo-brand-logo"
          />

          <span className="demo-brand-divider" />

          <span className="demo-brand-title">
          NBME® | Assessment Data API Concept Demo
          </span>
        </a>

        <button
  className="demo-interest-button"
  onClick={onInterestClick}
>
          <span>I'm interested</span>
          <span aria-hidden="true">→</span>
        </button>
      </header>

      <nav className="demo-toggle-bar">
      <div className="demo-toggle">
  <span
    className={`demo-toggle-slider ${
      currentPage === "student-insights"
        ? "position-student"
        : currentPage === "curriculum-insights"
        ? "position-curriculum"
        : "position-home"
    }`}
    aria-hidden="true"
  />

  <button
    className={
      currentPage === "home"
        ? "demo-toggle-item active"
        : "demo-toggle-item"
    }
    onClick={() => navigate("home")}
  >
    How it Works
  </button>

          <button
            className={
              currentPage === "student-insights"
                ? "demo-toggle-item active"
                : "demo-toggle-item"
            }
            onClick={() => navigate("student-insights")}
          >
            Student Insights
          </button>

          <button
            className={
              currentPage === "curriculum-insights"
                ? "demo-toggle-item active"
                : "demo-toggle-item"
            }
            onClick={() => navigate("curriculum-insights")}
          >
            Curriculum Insights
          </button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;