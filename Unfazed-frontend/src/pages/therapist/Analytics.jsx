import { useMemo, useState } from "react";

import {
  TrendingUp,
  TrendingDown,
  Users,
  CalendarDays,
  Wallet,
  Activity,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Clock,
  CheckCircle2,
  CircleDollarSign,
  Sparkles,
  ChevronDown
} from "lucide-react";

import PageHeader from "../../components/dashboard/PageHeader";
import StatCard from "../../components/dashboard/StatCard";

/*
  UNFAZED ANALYTICS DASHBOARD

  This page currently uses fictional demonstration data.

  All calculations happen in the frontend.

  Production integration requires:
  - Authenticated analytics API
  - Therapist-specific database queries
  - Date-filtered aggregation
  - Accurate payment and appointment records
*/

const monthlyData = [
  {
    month: "Jan",
    revenue: 32000,
    sessions: 28,
    clients: 12,
    completed: 24
  },
  {
    month: "Feb",
    revenue: 38500,
    sessions: 34,
    clients: 15,
    completed: 29
  },
  {
    month: "Mar",
    revenue: 42000,
    sessions: 39,
    clients: 17,
    completed: 34
  },
  {
    month: "Apr",
    revenue: 46000,
    sessions: 43,
    clients: 19,
    completed: 38
  },
  {
    month: "May",
    revenue: 52000,
    sessions: 48,
    clients: 22,
    completed: 43
  },
  {
    month: "Jun",
    revenue: 49000,
    sessions: 45,
    clients: 23,
    completed: 40
  },
  {
    month: "Jul",
    revenue: 58000,
    sessions: 54,
    clients: 25,
    completed: 48
  },
  {
    month: "Aug",
    revenue: 61000,
    sessions: 57,
    clients: 27,
    completed: 51
  },
  {
    month: "Sep",
    revenue: 68000,
    sessions: 63,
    clients: 30,
    completed: 57
  },
  {
    month: "Oct",
    revenue: 72000,
    sessions: 68,
    clients: 32,
    completed: 62
  },
  {
    month: "Nov",
    revenue: 78500,
    sessions: 72,
    clients: 35,
    completed: 66
  },
  {
    month: "Dec",
    revenue: 84000,
    sessions: 78,
    clients: 38,
    completed: 72
  }
];

const serviceData = [
  {
    name: "Individual Therapy",
    percentage: 48,
    sessions: 96,
    amount: 120000
  },
  {
    name: "Couples Therapy",
    percentage: 25,
    sessions: 50,
    amount: 75000
  },
  {
    name: "Initial Consultation",
    percentage: 17,
    sessions: 34,
    amount: 51000
  },
  {
    name: "Follow-up Sessions",
    percentage: 10,
    sessions: 20,
    amount: 30000
  }
];

const weeklyData = [
  { day: "Mon", completed: 8, cancelled: 1 },
  { day: "Tue", completed: 10, cancelled: 2 },
  { day: "Wed", completed: 7, cancelled: 1 },
  { day: "Thu", completed: 12, cancelled: 1 },
  { day: "Fri", completed: 9, cancelled: 2 },
  { day: "Sat", completed: 6, cancelled: 0 },
  { day: "Sun", completed: 2, cancelled: 0 }
];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

const formatCompactCurrency = (amount) => {
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }

  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(0)}k`;
  }

  return `₹${amount}`;
};

// Reusable SVG line chart

function RevenueChart({ data }) {
  const width = 700;
  const height = 245;

  const left = 55;
  const right = 20;
  const top = 20;
  const bottom = 42;

  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;

  const maximum = Math.max(
    ...data.map((item) => item.revenue),
    10000
  );

  const roundedMaximum = Math.ceil(maximum / 20000) * 20000;

  const points = data.map((item, index) => {
    const x =
      left +
      (index / Math.max(data.length - 1, 1)) * chartWidth;

    const y =
      top +
      chartHeight -
      (item.revenue / roundedMaximum) * chartHeight;

    return {
      x,
      y,
      ...item
    };
  });

  const linePoints = points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");

  const areaPoints = [
    `${left},${top + chartHeight}`,
    linePoints,
    `${left + chartWidth},${top + chartHeight}`
  ].join(" ");

  const gridValues = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="analytics-chart-container">

      <svg
        className="revenue-chart-svg"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Monthly revenue line chart"
      >

        {gridValues.map((value) => {
          const y = top + chartHeight * (1 - value);

          return (
            <g key={value}>

              <line
                x1={left}
                y1={y}
                x2={width - right}
                y2={y}
                className="chart-grid-line"
              />

              <text
                x={left - 10}
                y={y + 4}
                textAnchor="end"
                className="chart-axis-label"
              >
                {formatCompactCurrency(roundedMaximum * value)}
              </text>

            </g>
          );
        })}

        <defs>
          <linearGradient
            id="revenueGradient"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#527f5d"
              stopOpacity="0.25"
            />

            <stop
              offset="100%"
              stopColor="#527f5d"
              stopOpacity="0.01"
            />
          </linearGradient>
        </defs>

        <polygon
          points={areaPoints}
          fill="url(#revenueGradient)"
        />

        <polyline
          points={linePoints}
          className="revenue-chart-line"
        />

        {points.map((point) => (
          <g key={point.month}>

            <circle
              cx={point.x}
              cy={point.y}
              r="4"
              className="revenue-chart-point"
            >
              <title>
                {point.month}: {formatCurrency(point.revenue)}
              </title>
            </circle>

            <text
              x={point.x}
              y={height - 12}
              textAnchor="middle"
              className="chart-axis-label"
            >
              {point.month}
            </text>

          </g>
        ))}

      </svg>

    </div>
  );
}

// Reusable weekly appointment chart

function WeeklyChart({ data }) {
  const maxValue = Math.max(
    ...data.map((item) => item.completed + item.cancelled),
    1
  );

  return (
    <div className="weekly-chart">

      {data.map((item) => {
        const completedHeight =
          (item.completed / maxValue) * 100;

        const cancelledHeight =
          (item.cancelled / maxValue) * 100;

        return (
          <div className="weekly-chart-column" key={item.day}>

            <div className="weekly-chart-bars">

              <div
                className="weekly-bar completed-bar"
                style={{ height: `${completedHeight}%` }}
                title={`${item.completed} completed`}
              />

              <div
                className="weekly-bar cancelled-bar"
                style={{ height: `${cancelledHeight}%` }}
                title={`${item.cancelled} cancelled`}
              />

            </div>

            <span>{item.day}</span>

          </div>
        );
      })}

    </div>
  );
}

function Analytics() {
  const [period, setPeriod] = useState("12");

  const [selectedMetric, setSelectedMetric] =
    useState("revenue");

  const [showInsights, setShowInsights] = useState(true);

  // Filter data based on selected period

  const filteredData = useMemo(() => {
    const count = Number(period);

    return monthlyData.slice(-count);
  }, [period]);

  // Current period calculations

  const totalRevenue = filteredData.reduce(
    (total, item) => total + item.revenue,
    0
  );

  const totalSessions = filteredData.reduce(
    (total, item) => total + item.sessions,
    0
  );

  const latestMonth = filteredData[filteredData.length - 1];

  const previousMonth =
    filteredData.length > 1
      ? filteredData[filteredData.length - 2]
      : latestMonth;

  const revenueGrowth = previousMonth.revenue
    ? (
        ((latestMonth.revenue - previousMonth.revenue) /
          previousMonth.revenue) *
        100
      ).toFixed(1)
    : "0.0";

  const completedSessions = filteredData.reduce(
    (total, item) => total + item.completed,
    0
  );

  const completionRate = totalSessions
    ? Math.round((completedSessions / totalSessions) * 100)
    : 0;

  const averageRevenue = filteredData.length
    ? totalRevenue / filteredData.length
    : 0;

  const averageSessionRevenue = totalSessions
    ? totalRevenue / totalSessions
    : 0;

  const currentClients = latestMonth.clients;

  const clientGrowth = previousMonth.clients
    ? (
        ((latestMonth.clients - previousMonth.clients) /
          previousMonth.clients) *
        100
      ).toFixed(1)
    : "0.0";

  // Chart data

  const chartData = useMemo(() => {
    if (selectedMetric === "sessions") {
      return filteredData.map((item) => ({
        ...item,
        revenue: item.sessions * 1000
      }));
    }

    return filteredData;
  }, [filteredData, selectedMetric]);

  // CSV export

  const handleExport = () => {
    const headers = [
      "Month",
      "Revenue",
      "Sessions",
      "Active Clients",
      "Completed Sessions"
    ];

    const rows = filteredData.map((item) => [
      item.month,
      item.revenue,
      item.sessions,
      item.clients,
      item.completed
    ]);

    const csv = [
      headers,
      ...rows
    ]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(
      [csv],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "unfazed-analytics-report.csv";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="analytics-page">

      {/* PAGE HEADER */}

      <PageHeader
        eyebrow="PRACTICE PERFORMANCE"
        title="Analytics & insights"
        description="Understand your practice performance and make informed business decisions."
        actionLabel="Export report"
        actionIcon={Download}
        onAction={handleExport}
      />

      {/* FILTERS */}

      <section className="analytics-filter-bar">

        <div className="analytics-period-label">
          <CalendarDays size={16} />

          <span>Reporting period</span>
        </div>

        <div className="analytics-period-select">

          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            aria-label="Select reporting period"
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
          </select>

          <ChevronDown size={15} />

        </div>

      </section>

      {/* STATISTICS */}

      <section className="analytics-stats-grid">

        <StatCard
          title="Total revenue"
          value={formatCurrency(totalRevenue)}
          change={`${revenueGrowth >= 0 ? "+" : ""}${revenueGrowth}%`}
          description="Compared with previous month"
          icon={Wallet}
          trend={revenueGrowth >= 0 ? "up" : "down"}
          accent="green"
        />

        <StatCard
          title="Total sessions"
          value={totalSessions}
          change="Sessions recorded"
          description="Across the selected period"
          icon={CalendarDays}
          accent="peach"
        />

        <StatCard
          title="Active clients"
          value={currentClients}
          change={`${clientGrowth >= 0 ? "+" : ""}${clientGrowth}%`}
          description="Compared with previous month"
          icon={Users}
          trend={clientGrowth >= 0 ? "up" : "down"}
          accent="blue"
        />

        <StatCard
          title="Completion rate"
          value={`${completionRate}%`}
          change="Session completion"
          description="Completed / scheduled sessions"
          icon={Target}
          accent="purple"
        />

      </section>

      {/* REVENUE ANALYSIS */}

      <section className="analytics-main-grid">

        <div className="analytics-card revenue-analysis-card">

          <div className="analytics-card-header">

            <div>
              <span className="analytics-section-label">
                FINANCIAL PERFORMANCE
              </span>

              <h2>Revenue overview</h2>

              <p>
                Track your financial performance over time.
              </p>
            </div>

            <div className="analytics-chart-toggle">

              <button
                className={
                  selectedMetric === "revenue" ? "active" : ""
                }
                onClick={() => setSelectedMetric("revenue")}
              >
                Revenue
              </button>

              <button
                className={
                  selectedMetric === "sessions" ? "active" : ""
                }
                onClick={() => setSelectedMetric("sessions")}
              >
                Sessions
              </button>

            </div>

          </div>

          <div className="revenue-chart-summary">

            <div>
              <span>
                {selectedMetric === "revenue"
                  ? "Total revenue"
                  : "Total sessions"}
              </span>

              <strong>
                {selectedMetric === "revenue"
                  ? formatCurrency(totalRevenue)
                  : totalSessions}
              </strong>
            </div>

            <span className="analytics-growth-indicator">
              <TrendingUp size={14} />
              {selectedMetric === "revenue"
                ? `${revenueGrowth}%`
                : `${totalSessions} sessions`}
            </span>

          </div>

          <RevenueChart data={chartData} />

          <div className="analytics-chart-footer">
            <span>Monthly performance</span>

            <span>
              {filteredData.length} months displayed
            </span>
          </div>

        </div>

        {/* PERFORMANCE SUMMARY */}

        <div className="analytics-card performance-card">

          <div className="analytics-card-header">

            <div>
              <span className="analytics-section-label">
                PRACTICE HEALTH
              </span>

              <h2>Performance summary</h2>
            </div>

            <Activity size={19} className="analytics-heading-icon" />

          </div>

          <div className="performance-highlight">

            <div className="performance-circle">
              <span>{completionRate}%</span>
            </div>

            <div>
              <strong>Session completion</strong>

              <p>
                {completedSessions} completed sessions
                out of {totalSessions} recorded sessions.
              </p>
            </div>

          </div>

          <div className="performance-divider" />

          <div className="performance-metric">

            <div className="performance-metric-icon">
              <CircleDollarSign size={17} />
            </div>

            <div>
              <span>Average monthly revenue</span>
              <strong>{formatCurrency(averageRevenue)}</strong>
            </div>

          </div>

          <div className="performance-metric">

            <div className="performance-metric-icon">
              <CalendarDays size={17} />
            </div>

            <div>
              <span>Average session value</span>
              <strong>{formatCurrency(averageSessionRevenue)}</strong>
            </div>

          </div>

          <div className="performance-metric">

            <div className="performance-metric-icon">
              <Users size={17} />
            </div>

            <div>
              <span>Current active clients</span>
              <strong>{currentClients}</strong>
            </div>

          </div>

        </div>

      </section>

      {/* SECONDARY ANALYTICS */}

      <section className="analytics-secondary-grid">

        {/* WEEKLY APPOINTMENTS */}

        <div className="analytics-card weekly-performance-card">

          <div className="analytics-card-header">

            <div>
              <span className="analytics-section-label">
                APPOINTMENT ACTIVITY
              </span>

              <h2>Weekly sessions</h2>

              <p>
                Demonstration of completed and cancelled sessions.
              </p>
            </div>

          </div>

          <div className="weekly-chart-legend">

            <span>
              <i className="legend-completed" />
              Completed
            </span>

            <span>
              <i className="legend-cancelled" />
              Cancelled
            </span>

          </div>

          <WeeklyChart data={weeklyData} />

          <div className="weekly-chart-footer">
            <div>
              <span>Completed</span>
              <strong>
                {weeklyData.reduce(
                  (total, item) => total + item.completed,
                  0
                )}
              </strong>
            </div>

            <div>
              <span>Cancelled</span>
              <strong>
                {weeklyData.reduce(
                  (total, item) => total + item.cancelled,
                  0
                )}
              </strong>
            </div>

          </div>

        </div>

        {/* SERVICE DISTRIBUTION */}

        <div className="analytics-card service-distribution-card">

          <div className="analytics-card-header">

            <div>
              <span className="analytics-section-label">
                SERVICE ANALYSIS
              </span>

              <h2>Service distribution</h2>

              <p>
                Breakdown of your service categories.
              </p>
            </div>

          </div>

          <div className="service-distribution-list">

            {serviceData.map((service, index) => (
              <div
                className="service-distribution-item"
                key={service.name}
              >

                <div className="service-distribution-top">

                  <div className="service-distribution-name">
                    <span className={`service-color service-color-${index}`} />

                    <strong>{service.name}</strong>
                  </div>

                  <span>{service.percentage}%</span>

                </div>

                <div className="service-progress-track">

                  <div
                    className={`service-progress-fill service-fill-${index}`}
                    style={{
                      width: `${service.percentage}%`
                    }}
                  />

                </div>

                <div className="service-distribution-bottom">

                  <span>{service.sessions} sessions</span>

                  <strong>
                    {formatCurrency(service.amount)}
                  </strong>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CLIENT GROWTH */}

      <section className="analytics-card client-growth-card">

        <div className="analytics-card-header">

          <div>
            <span className="analytics-section-label">
              CLIENT ACQUISITION
            </span>

            <h2>Client growth</h2>

            <p>
              Monitor the growth of your active client base.
            </p>
          </div>

          <div className="client-growth-indicator">
            <TrendingUp size={15} />
            <span>Growth overview</span>
          </div>

        </div>

        <div className="client-growth-chart">

          {filteredData.map((item) => {
            const maxClients = Math.max(
              ...filteredData.map((month) => month.clients),
              1
            );

            const height =
              (item.clients / maxClients) * 100;

            return (
              <div
                className="client-growth-column"
                key={item.month}
              >

                <span className="client-growth-value">
                  {item.clients}
                </span>

                <div className="client-growth-bar-wrapper">

                  <div
                    className="client-growth-bar"
                    style={{
                      height: `${height}%`
                    }}
                  />

                </div>

                <span className="client-growth-month">
                  {item.month}
                </span>

              </div>
            );
          })}

        </div>

      </section>

      {/* BUSINESS INSIGHTS */}

      <section className="analytics-insights-section">

        <button
          className="analytics-insights-heading"
          onClick={() => setShowInsights((previous) => !previous)}
        >

          <div className="analytics-insights-title">

            <div className="insights-icon">
              <Sparkles size={19} />
            </div>

            <div>
              <h2>Practice insights</h2>

              <p>
                Highlights calculated from demonstration data.
              </p>
            </div>

          </div>

          <ChevronDown
            size={18}
            className={showInsights ? "rotated" : ""}
          />

        </button>

        {showInsights && (
          <div className="analytics-insights-grid">

            <div className="analytics-insight-card">

              <div className="insight-card-icon insight-green">
                <TrendingUp size={18} />
              </div>

              <div>
                <span>Revenue performance</span>

                <h3>
                  {revenueGrowth >= 0
                    ? "Revenue increased"
                    : "Revenue decreased"}
                </h3>

                <p>
                  Revenue changed by {Math.abs(revenueGrowth)}%
                  compared with the previous month.
                </p>
              </div>

            </div>

            <div className="analytics-insight-card">

              <div className="insight-card-icon insight-peach">
                <Users size={18} />
              </div>

              <div>
                <span>Client acquisition</span>

                <h3>
                  {currentClients} active clients
                </h3>

                <p>
                  Your latest monthly record contains
                  {` ${currentClients} `}active clients.
                </p>
              </div>

            </div>

            <div className="analytics-insight-card">

              <div className="insight-card-icon insight-blue">
                <Target size={18} />
              </div>

              <div>
                <span>Session consistency</span>

                <h3>{completionRate}% completion</h3>

                <p>
                  This is the completion rate calculated
                  from the displayed demonstration records.
                </p>
              </div>

            </div>

          </div>
        )}

      </section>

      {/* DEMO DISCLAIMER */}

      <div className="analytics-demo-footer">
        <Activity size={15} />

        <span>
          These analytics are generated from fictional sample
          records. Connect the backend before using these
          figures for actual business decisions.
        </span>

      </div>

    </div>
  );
}

export default Analytics;