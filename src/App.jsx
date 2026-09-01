import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ChooseSchool from "./pages/ChooseSchool";
import StudentInsights from "./pages/StudentInsights";
import CurriculumInsights from "./pages/CurriculumInsights";
import Interest from "./pages/Interest";
import { useEffect, useState } from "react";

function App() {
  const [page, setPage] = useState(
    window.location.hash.replace("#", "") || "home"
  );

  const [showIdleWarning, setShowIdleWarning] = useState(false);
  const [showInterestModal, setShowInterestModal] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(window.location.hash.replace("#", "") || "home");
    };
  
    window.addEventListener("hashchange", handleHashChange);
  
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  useEffect(() => {
    const WARNING_TIME = 2 * 60 * 1000 + 45 * 1000; // 2 min 45 sec
    const RESET_TIME = 3 * 60 * 1000; // 3 minutes
  
    let warningTimer;
    let resetTimer;
  
    const startIdleTimers = () => {
      clearTimeout(warningTimer);
      clearTimeout(resetTimer);
  
      setShowIdleWarning(false);
  
      warningTimer = setTimeout(() => {
        
        setShowIdleWarning(true);
      }, WARNING_TIME);
  
      resetTimer = setTimeout(() => {
        
  
        setShowIdleWarning(false);
  
        window.location.hash = "";
        setPage("home");
  
        window.scrollTo({
          top: 0,
          behavior: "auto",
        });
      }, RESET_TIME);
    };
  
    const handleUserActivity = () => {
      startIdleTimers();
    };
  
    /*
     * Only intentional interaction resets the kiosk timer.
     *
     * Do NOT use mousemove or scroll here because:
     * - tiny mouse movements can constantly restart the timer
     * - the app itself performs automatic scrolling
     */
    const activityEvents = [
      "pointerdown",
      "keydown",
      "wheel",
    ];
  
    activityEvents.forEach((event) => {
      window.addEventListener(event, handleUserActivity, {
        passive: true,
      });
    });
  
    // Start the countdown immediately
    startIdleTimers();
  
    return () => {
      clearTimeout(warningTimer);
      clearTimeout(resetTimer);
  
      activityEvents.forEach((event) => {
        window.removeEventListener(event, handleUserActivity);
      });
    };
  }, []);


  return (
    <>
      <Navbar onInterestClick={() => setShowInterestModal(true)} />

      {showInterestModal && (
  <div
    className="interest-modal-overlay"
    onClick={() => setShowInterestModal(false)}
  >
    <div
      className="interest-modal"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="interest-modal-close"
        onClick={() => setShowInterestModal(false)}
        aria-label="Close interest form"
      >
        ×
      </button>

      <Interest
  isModal
  onClose={() => setShowInterestModal(false)}
/>
    </div>
  </div>
)}

      {showIdleWarning && (
  <div className="idle-warning-overlay">
    <div className="idle-warning-modal">
      <p className="idle-warning-label">
        Still exploring?
      </p>

      <h2>This demo will reset in 15 seconds.</h2>

      <p>
        Continue exploring to keep this session open.
      </p>

      <button
        className="idle-warning-button"
        onClick={() => setShowIdleWarning(false)}
      >
        Continue exploring
      </button>
    </div>
  </div>
)}

      {page === "home" && <Home />}
      {page === "choose-school" && <ChooseSchool />}
      {page === "student-insights" && <StudentInsights />}
      {page === "curriculum-insights" && <CurriculumInsights />}
      {page === "interest" && <Interest />}
    </>
  );

}

export default App;