function TripAdvice({ adviceList }) {
  return (
    <div className="card">
      <h2>Trip Advice</h2>
      <div className="advice-list">
        {adviceList.map((tip, index) => (
          <div className="advice-item" key={index}>
            {tip}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TripAdvice;