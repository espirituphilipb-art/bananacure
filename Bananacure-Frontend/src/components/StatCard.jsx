function StatCard({ title, value, subtitle, icon }) {
  return (
    <div className="card stat-card">
      <div
        className="card-top"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "12px",
        }}
      >
        <div>
          <span className="card-title">{title}</span>
          <h2 className="card-value">{value}</h2>
          <p className="card-subtitle">{subtitle}</p>
        </div>

        <div
          className="card-icon"
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "12px",
            backgroundColor: "#ecfdf5",
            color: "#059669",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1rem",
            flexShrink: 0,
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;