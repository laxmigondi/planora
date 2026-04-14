function RecentSearches({ recentSearches, handleRecentClick }) {
  if (recentSearches.length === 0) return null;

  return (
    <div className="card">
      <h2>Recent Searches</h2>
      <div className="recent-searches">
        {recentSearches.map((item, index) => (
          <button
            key={index}
            className="recent-btn"
            onClick={() => handleRecentClick(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RecentSearches;