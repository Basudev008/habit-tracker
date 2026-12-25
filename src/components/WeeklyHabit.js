import React, { Component } from "react";
import { connect } from "react-redux";

import { addStatusToDate, deleteHabit } from "../actions";
import WeekDate from "./WeekDate";

function buildLastSevenDays() {
  const days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today.getTime() - 86400000 * i);
    const key = `${d.getDate()}-${d.getMonth() + 1}-${d.getFullYear()}`;
    days.push({
      key,
      dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
      dateLabel: d.toLocaleDateString("en-US", { day: "numeric", month: "short" }),
      isToday: i === 0,
    });
  }
  return days;
}

class WeeklyHabit extends Component {
  constructor(props) {
    super(props);
    this.state = {
      days: buildLastSevenDays(),
    };
  }

  componentDidMount() {
    this.state.days.forEach((day) => {
      this.props.dispatch(addStatusToDate(this.props.habit.title, day.key));
    });
  }

  handleDelete = () => {
    this.props.dispatch(deleteHabit(this.props.habit.title));
  };

  render() {
    const { habit } = this.props;
    const doneCount = this.state.days.filter(
      (day) => habit[day.key] === "done"
    ).length;

    return (
      <article className="habit-week">
        <div className="habit-week-header">
          <div className="habit-week-title-group">
            <h3>{habit.title}</h3>
            <span className="habit-week-meta">
              {habit.duration} min &bull; {habit.time}
            </span>
          </div>
          <div className="habit-week-actions">
            <span className="completion-badge">
              {doneCount} / 7 done
            </span>
            <button
              type="button"
              className="btn-icon-danger"
              onClick={this.handleDelete}
              aria-label={`Delete ${habit.title}`}
              title={`Delete ${habit.title}`}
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

        <div className="week-days">
          {this.state.days.map((day) => (
            <WeekDate
              habit={habit}
              date={day.key}
              dayName={day.dayName}
              dateLabel={day.dateLabel}
              isToday={day.isToday}
              key={day.key}
            />
          ))}
        </div>
      </article>
    );
  }
}

function mapStateToProps(state) {
  return { state };
}

export default connect(mapStateToProps)(WeeklyHabit);
