import { ArrowDownRight, ArrowUpRight } from "lucide-react";

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  trend = "up",
  accent = "green"
}) {
  return (
    <article className={`stat-card stat-card--${accent}`}>
      <div className="stat-card-top">
        <div className="stat-card-icon">
          {Icon && <Icon size={20} strokeWidth={1.8} />}
        </div>

        <span className="stat-card-period">This month</span>
      </div>

      <div className="stat-card-value">
        <h2>{value}</h2>
      </div>

      <p className="stat-card-title">{title}</p>

      <div className="stat-card-footer">
        {change && (
          <span
            className={`stat-change ${
              trend === "down" ? "negative" : "positive"
            }`}
          >
            {trend === "down" ? (
              <ArrowDownRight size={14} />
            ) : (
              <ArrowUpRight size={14} />
            )}

            {change}
          </span>
        )}

        {description && (
          <span className="stat-card-description">
            {description}
          </span>
        )}
      </div>
    </article>
  );
}

export default StatCard;