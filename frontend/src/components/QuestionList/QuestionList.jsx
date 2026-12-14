import PropTypes from "prop-types";
import {
  activeFilterShape,
  questionShape,
  userShape,
} from "../../utils/propShapes.js";
import QuestionCard from "../QuestionCard/QuestionCard.jsx";
import "./QuestionList.css";

function joinWithAnd(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export default function QuestionList({
  questions,
  loading,
  activeFilters,
  onClearFilters,
  user,
}) {
  if (!loading && questions.length === 0) {
    if (activeFilters.length === 0) {
      return <p className="question-list-empty muted">No questions yet.</p>;
    }
    const described = activeFilters.map((f) => `${f.label}: ${f.value}`);
    return (
      <div className="question-list-empty">
        <p className="muted">No questions match {joinWithAnd(described)}.</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClearFilters}
        >
          Clear filters
        </button>
      </div>
    );
  }

  return (
    <ul className={`question-list${loading ? " question-list-loading" : ""}`}>
      {questions.map((question) => (
        <li key={question._id}>
          <QuestionCard question={question} user={user} />
        </li>
      ))}
    </ul>
  );
}

QuestionList.propTypes = {
  questions: PropTypes.arrayOf(questionShape).isRequired,
  loading: PropTypes.bool.isRequired,
  activeFilters: PropTypes.arrayOf(activeFilterShape).isRequired,
  onClearFilters: PropTypes.func.isRequired,
  user: userShape,
};
