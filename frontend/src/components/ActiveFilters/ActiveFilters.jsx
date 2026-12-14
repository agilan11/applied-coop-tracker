import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { activeFilterShape } from "../../utils/propShapes.js";
import "./ActiveFilters.css";

export default function ActiveFilters({ filters, onRemove, onClearAll }) {
  const listRef = useRef(null);
  const removedIndex = useRef(null);

  // After a chip is removed, move focus to the chip that took its place.
  useEffect(() => {
    if (removedIndex.current === null) return;
    const chips = listRef.current?.querySelectorAll("button");
    if (chips?.length) {
      chips[Math.min(removedIndex.current, chips.length - 1)].focus();
    }
    removedIndex.current = null;
  }, [filters]);

  if (filters.length === 0) return null;

  function handleRemove(index, key) {
    removedIndex.current = index;
    onRemove(key);
  }

  return (
    <div className="active-filters">
      <p id="active-filters-label" className="active-filters-label">
        Active filters
      </p>
      <ul
        ref={listRef}
        className="active-filters-list"
        aria-labelledby="active-filters-label"
      >
        {filters.map((filter, index) => (
          <li key={filter.key}>
            <button
              type="button"
              className="active-filters-chip"
              aria-label={`Remove filter ${filter.label}: ${filter.value}`}
              onClick={() => handleRemove(index, filter.key)}
            >
              {filter.label}: {filter.value}
              <span aria-hidden="true"> ×</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" className="btn btn-secondary" onClick={onClearAll}>
        Clear all
      </button>
    </div>
  );
}

ActiveFilters.propTypes = {
  filters: PropTypes.arrayOf(activeFilterShape).isRequired,
  onRemove: PropTypes.func.isRequired,
  onClearAll: PropTypes.func.isRequired,
};
