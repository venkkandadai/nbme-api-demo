function SchoolCard({ school, onSelect }) {
    return (
      <article
        className="school-card"
        onClick={() => onSelect(school)}
      >
        <h2>{school.school_name}</h2>
  
        <div className="school-stat">
          <strong>{school.administrations}</strong>
          <span>Administrations</span>
        </div>
  
        <div className="school-stat">
          <strong>{school.products}</strong>
          <span>Assessment Products</span>
        </div>
  
        <div className="school-stat">
          <strong>{school.examinees}</strong>
          <span>Students</span>
        </div>
  
        <button>Launch Dashboard</button>
      </article>
    );
  }
  
  export default SchoolCard;