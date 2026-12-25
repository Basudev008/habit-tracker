import React, { Component } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";

import { changeView } from "../actions";
import WeeklyHabit from "./WeeklyHabit";

class WeeklyView extends Component {
  componentDidMount() {
    this.props.dispatch(changeView(true));
  }

  render() {
    const { habits } = this.props.state;

    return (
      <section className="panel weekly-view" aria-label="Weekly habit progress">
        <div className="panel-header">
          <div>
            <h2>Weekly Overview</h2>
            <p className="panel-subtitle">
              Click any day card to cycle between Done, Missed, and Pending.
            </p>
          </div>
          <div className="legend" aria-label="Status legend">
            <span className="legend-item">
              <span className="legend-dot dot-done" /> Done
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-notdone" /> Missed
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-none" /> Pending
            </span>
          </div>
        </div>

        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits to track yet.</p>
            <Link to="/add-habit" className="btn btn-primary">
              Add a habit
            </Link>
          </div>
        ) : (
          <div className="weekly-list">
            {habits.map((habit) => (
              <WeeklyHabit habit={habit} key={`habit-${habit.title}`} />
            ))}
          </div>
        )}
      </section>
    );
  }
}

function mapStateToProps(state) {
  return { state };
}

export default connect(mapStateToProps)(WeeklyView);
