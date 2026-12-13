import PropTypes from "prop-types";
import "./WeeklyChart.css";

const WIDTH = 600;
const HEIGHT = 280;
const MARGIN = { top: 36, right: 12, bottom: 44, left: 40 };
const TICK_COUNT = 4;

export default function WeeklyChart({ weeks }) {
  const plotWidth = WIDTH - MARGIN.left - MARGIN.right;
  const plotHeight = HEIGHT - MARGIN.top - MARGIN.bottom;
  const maxCount = Math.max(...weeks.map((w) => w.count));
  const step = Math.max(1, Math.ceil(maxCount / TICK_COUNT));
  const yMax = step * TICK_COUNT;
  const slot = plotWidth / weeks.length;
  const barWidth = slot * 0.6;
  const baseline = MARGIN.top + plotHeight;
  const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, i) => i * step);
  const yFor = (value) => baseline - (value / yMax) * plotHeight;

  const peak = weeks.reduce((best, w) => (w.count > best.count ? w : best));
  const summary =
    maxCount > 0
      ? `Highest: ${peak.count} in the week of ${peak.label}.`
      : "No applications in this period.";
  const ariaLabel = `Bar chart of applications per week for the last ${weeks.length} weeks, from ${weeks[0].label} to ${weeks[weeks.length - 1].label}. ${summary}`;

  return (
    <figure className="weekly-chart">
      <svg
        className="weekly-chart-svg"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={ariaLabel}
      >
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              className="weekly-chart-grid"
              x1={MARGIN.left}
              x2={WIDTH - MARGIN.right}
              y1={yFor(tick)}
              y2={yFor(tick)}
            />
            <text
              className="weekly-chart-text"
              x={MARGIN.left - 8}
              y={yFor(tick)}
              textAnchor="end"
              dominantBaseline="middle"
            >
              {tick}
            </text>
          </g>
        ))}
        <line
          className="weekly-chart-axis"
          x1={MARGIN.left}
          x2={MARGIN.left}
          y1={MARGIN.top}
          y2={baseline}
        />
        <line
          className="weekly-chart-axis"
          x1={MARGIN.left}
          x2={WIDTH - MARGIN.right}
          y1={baseline}
          y2={baseline}
        />
        {weeks.map((week, i) => {
          const center = MARGIN.left + slot * i + slot / 2;
          return (
            <g key={week.label + i}>
              {week.count > 0 && (
                <>
                  <rect
                    className="weekly-chart-bar"
                    x={center - barWidth / 2}
                    y={yFor(week.count)}
                    width={barWidth}
                    height={baseline - yFor(week.count)}
                  />
                  <text
                    className="weekly-chart-value"
                    x={center}
                    y={yFor(week.count) - 4}
                    textAnchor="middle"
                  >
                    {week.count}
                  </text>
                </>
              )}
              <text
                className={`weekly-chart-text${(weeks.length - 1 - i) % 2 ? " weekly-chart-label-alt" : ""}`}
                x={center}
                y={baseline + 8}
                textAnchor="middle"
                dominantBaseline="hanging"
              >
                {week.label}
              </text>
            </g>
          );
        })}
      </svg>
      <table className="visually-hidden">
        <caption>Applications per week (week starting Monday)</caption>
        <thead>
          <tr>
            <th scope="col">Week of</th>
            <th scope="col">Applications</th>
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, i) => (
            <tr key={week.label + i}>
              <th scope="row">{week.label}</th>
              <td>{week.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

WeeklyChart.propTypes = {
  weeks: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      count: PropTypes.number.isRequired,
    }),
  ).isRequired,
};
