function AirQualityCard({ airQualityData }) {
  const getAQILabel = (aqi) => {
    switch (aqi) {
      case 1:
        return "Good";
      case 2:
        return "Fair";
      case 3:
        return "Moderate";
      case 4:
        return "Poor";
      case 5:
        return "Very Poor";
      default:
        return "--";
    }
  };

  const aqi = airQualityData?.list?.[0]?.main?.aqi;

  return (
    <div className="card">
      <h2>Air Quality</h2>
      {aqi ? (
        <>
          <p>AQI Level: {aqi}</p>
          <p>Status: {getAQILabel(aqi)}</p>
        </>
      ) : (
        <p>AQI: --</p>
      )}
    </div>
  );
}

export default AirQualityCard;