function ProgressCard({ title, value }) {
  return (
    <div className="progress-card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h4>{title}</h4>
        <span className="progress-value">{value}%</span>
      </div>

      <div className="progress-bar-bg">
        <div
          className="progress-bar-fill"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressCard;