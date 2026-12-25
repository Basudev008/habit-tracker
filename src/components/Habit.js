import React, { Component } from "react";
import { connect } from "react-redux";

import { deleteHabit } from "../actions";

function formatTime(timeStr) {
  if (!timeStr || !timeStr.includes(":")) return timeStr || "—";
  const [hourStr, minStr] = timeStr.split(":");
  const hour = Number(hourStr);
  if (Number.isNaN(hour)) return timeStr;
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minStr} ${period}`;
}

class Habit extends Component {
  handleDelete = () => {
    this.props.dispatch(deleteHabit(this.props.habit.title));
  };

  render() {
    const { title, duration, time } = this.props.habit;
    const initial = title ? title.trim().charAt(0).toUpperCase() : "H";

    return (
      <div className="habit-row">
        <div className="col-title habit-title-cell">
          <span className="habit-avatar" aria-hidden="true">
            {initial}
          </span>
          <span className="habit-title">{title}</span>
        </div>
        <div className="col-duration">
          <span className="meta-badge duration-badge">{duration} min</span>
        </div>
        <div className="col-time">
          <span className="meta-badge time-badge">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15 14" />
            </svg>
            {formatTime(time)}
          </span>
        </div>
        <div className="col-actions">
          <button
            type="button"
            className="btn-icon-danger"
            onClick={this.handleDelete}
            aria-label={`Delete ${title}`}
            title={`Delete ${title}`}
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      </div>
    );
  }
}

export default connect()(Habit);
