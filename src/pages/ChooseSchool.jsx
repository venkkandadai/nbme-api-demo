import { useEffect, useState } from "react";
import SchoolCard from "../components/SchoolCard";

function ChooseSchool() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    fetch("/data/schoolSummary.json")
      .then((response) => response.json())
      .then((data) => setSchools(data));
  }, []);

  function handleSelect(school) {
    alert(`Selected: ${school.school_name}`);
  }

  return (
    <main className="school-page">

      <h1>Select a Demo Institution</h1>

      <p>
        Choose one of our synthetic medical schools to begin exploring
        assessment data.
      </p>

      <div className="school-grid">

        {schools.map((school) => (
          <SchoolCard
            key={school.school_id}
            school={school}
            onSelect={handleSelect}
          />
        ))}

      </div>

    </main>
  );
}

export default ChooseSchool;