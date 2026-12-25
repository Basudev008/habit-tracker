import React, { Component } from "react";
import { connect } from "react-redux";

import { updateStatus } from "../actions";

const STATUS_LABELS = {
  done: "Done",
  notdone: "Missed",
  none: "Pending",
};

class WeekDate extends Component {
  getStatus() {
    const { habit, date } = this.props;
    const match = this.props.state.habits.find(
      (item) => item.title === habit.title
    );
    return (match && match[date]) || "none";
  }

  changeStatus(status) {
    let newStatus = "none";
    if (status === "none") newStatus = "done";
    else if (status === "done") newStatus = "notdone";

    this.props.dispatch(
      updateStatus(this.props.habit.title, this.props.date, newStatus)
    );
  }

  render() {
    const { dayName, dateLabel, isToday, habit } = this.props;
    const status = this.getStatus();
    const label = `${habit.title} on ${dateLabel}: ${STATUS_LABELS[status]}. Click to change.`;

    return (
      <button
        type="button"
        className={`week-day status-${status}${isToday ? " is-today" : ""}`}
        onClick={() => this.changeStatus(status)}
        aria-label={label}
        title={`${dateLabel} — ${STATUS_LABELS[status]}`}
      >
        <span className="week-day-name">{isToday ? "Today" : dayName}</span>
        <span className="week-day-date">{dateLabel}</span>
        <span className="status-icon" aria-hidden="true">
          {status === "done" && (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {status === "notdone" && (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          )}
          {status === "none" && (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="12" cy="12" r="2" fill="currentColor" />
            </svg>
          )}
        </span>
      </button>
    );
  }
}

function mapStateToProps(state) {
  return { state };
}

export default connect(mapStateToProps)(WeekDate);
