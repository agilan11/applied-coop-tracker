import { useState } from "react";
import PropTypes from "prop-types";
import { applicationShape } from "../../utils/propShapes.js";
import ApplicationCard from "../ApplicationCard/ApplicationCard.jsx";
import "./StatusColumn.css";

export default function StatusColumn({
  status,
  applications,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  const statusKey = status.toLowerCase();
  const headingId = `column-${statusKey}`;
  const [dragOver, setDragOver] = useState(false);

  // Only application cards from another column can be dropped here.
  function acceptsDrag(event) {
    const types = Array.from(event.dataTransfer.types);
    const fromCard = types.some((type) =>
      type.startsWith("application/x-applied-"),
    );
    return fromCard && !types.includes(`application/x-applied-${statusKey}`);
  }

  function handleDragEnter(event) {
    if (acceptsDrag(event)) setDragOver(true);
  }

  function handleDragOver(event) {
    if (!acceptsDrag(event)) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }

  function handleDragLeave(event) {
    // Ignore leave events fired when moving onto a child element.
    if (!event.currentTarget.contains(event.relatedTarget)) setDragOver(false);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragOver(false);
    const id = event.dataTransfer.getData("text/plain");
    if (!id || applications.some((a) => a._id === id)) return;
    onStatusChange(id, status);
  }

  return (
    <section
      className={`status-column status-${statusKey}${dragOver ? " status-column-drop" : ""}`}
      aria-labelledby={headingId}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h2 id={headingId} className="status-column-title">
        {status}
        <span className="status-column-count">{applications.length}</span>
      </h2>
      {dragOver && (
        <p className="status-column-drop-text">Drop to move to {status}</p>
      )}
      {applications.length === 0 ? (
        <p className="status-column-empty muted">No applications here.</p>
      ) : (
        <ul className="status-column-list">
          {applications.map((application) => (
            <li key={application._id}>
              <ApplicationCard
                application={application}
                onStatusChange={onStatusChange}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

StatusColumn.propTypes = {
  status: PropTypes.string.isRequired,
  applications: PropTypes.arrayOf(applicationShape).isRequired,
  onStatusChange: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};
