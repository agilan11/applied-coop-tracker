import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { applicationsApi } from "../../api/client.js";
import { APPLICATION_STATUSES } from "../../utils/constants.js";
import WeeklyChart from "../WeeklyChart/WeeklyChart.jsx";
import "./StatsPage.css";

const WEEK_COUNT = 12;
const RESPONDED_STATUSES = ["Interviewing", "Offer", "Rejected"];

// Monday of the week containing the given local calendar date, at local midnight.
function startOfWeek(year, month, day) {
  const date = new Date(year, month, day);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return date;
}

function formatWeekLabel(date) {
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

// Counts applications for the last 12 weeks (Monday start, local time),
// ending with the current week. Dates use their UTC calendar day.
function buildWeeks(applications, now = new Date()) {
  const current = startOfWeek(now.getFullYear(), now.getMonth(), now.getDate());
  const starts = Array.from({ length: WEEK_COUNT }, (_, i) => {
    const start = new Date(current);
    start.setDate(start.getDate() - 7 * (WEEK_COUNT - 1 - i));
    return start;
  });
  const counts = new Map(starts.map((s) => [s.getTime(), 0]));
  applications.forEach((application) => {
    const applied = new Date(application.dateApplied);
    if (Number.isNaN(applied.getTime())) return;
    const key = startOfWeek(
      applied.getUTCFullYear(),
      applied.getUTCMonth(),
      applied.getUTCDate(),
    ).getTime();
    if (counts.has(key)) counts.set(key, counts.get(key) + 1);
  });
  return starts.map((s) => ({
    label: formatWeekLabel(s),
    count: counts.get(s.getTime()),
  }));
}

export default function StatsPage() {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    applicationsApi
      .list({})
      .then((data) => !ignore && setApplications(data.applications))
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, []);

  const total = applications.length;
  const statusCounts = APPLICATION_STATUSES.map((status) => ({
    status,
    count: applications.filter((a) => a.status === status).length,
  }));
  const responded = statusCounts
    .filter((s) => RESPONDED_STATUSES.includes(s.status))
    .reduce((sum, s) => sum + s.count, 0);
  const responseRate = total > 0 ? Math.round((responded / total) * 100) : 0;

  return (
    <div className="page">
      <h1>Insights</h1>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      {loading && <p className="muted">Loading…</p>}

      {!loading && !error && total === 0 && (
        <div className="stats-card stats-empty">
          <p>Add your first application to see insights</p>
          <Link to="/applications" className="btn btn-primary">
            Go to My Applications
          </Link>
        </div>
      )}

      {!loading && total > 0 && (
        <>
          <section className="stats-section" aria-labelledby="stats-summary">
            <h2 id="stats-summary">Summary</h2>
            <dl className="stats-grid">
              <div className="stats-card">
                <dt>Total applications</dt>
                <dd className="stats-value">{total}</dd>
              </div>
              {statusCounts.map(({ status, count }) => (
                <div
                  key={status}
                  className={`stats-card stats-status stats-status-${status.toLowerCase()}`}
                >
                  <dt>{status}</dt>
                  <dd className="stats-value">{count}</dd>
                </div>
              ))}
              <div className="stats-card">
                <dt>Response rate</dt>
                <dd className="stats-value">{responseRate}%</dd>
              </div>
            </dl>
            <p className="muted stats-note">
              Response rate is the share of your applications that have moved
              past Applied: Interviewing, Offer, or Rejected.
            </p>
          </section>

          <section className="stats-section" aria-labelledby="stats-weekly">
            <h2 id="stats-weekly">Applications per week</h2>
            <div className="stats-card">
              <WeeklyChart weeks={buildWeeks(applications)} />
            </div>
          </section>
        </>
      )}
    </div>
  );
}
