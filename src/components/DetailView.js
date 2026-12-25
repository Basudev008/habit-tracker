import React, { Component } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";

import { changeView } from "../actions";
import Habit from "./Habit";

class DetailView extends Component {
  componentDidMount() {
    this.props.dispatch(changeView(false));
  }

  render() {
    const { habits } = this.props.state;
    const totalMinutes = habits.reduce(
      (sum, habit) => sum + (Number(habit.duration) || 0),
      0
    );

    return (
      <section className="panel detail-view" aria-label="Habit list">
        <div className="panel-header">
          <div>
            <h2>Your Habits</h2>
            <p className="panel-subtitle">
              Track your daily schedule and keep up your momentum.
            </p>
          </div>
          <div className="stats-group">
            <div className="stat-pill">
              <span className="stat-value">{habits.length}</span>
              <span className="stat-label">
                {habits.length === 1 ? "Habit" : "Habits"}
              </span>
            </div>
            <div className="stat-pill">
              <span className="stat-value">{totalMinutes}m</span>
              <span className="stat-label">Daily Goal</span>
            </div>
          </div>
        </div>

        {habits.length === 0 ? (
          <div className="empty-state">
            <p>No habits yet. Start building a routine today.</p>
            <Link to="/add-habit" className="btn btn-primary">
              Add your first habit
            </Link>
          </div>
        ) : (
          <div className="habit-table">
            <div className="habit-row habit-row-header">
              <div className="col-title">Habit</div>
              <div className="col-duration">Duration</div>
              <div className="col-time">Time</div>
              <div className="col-actions" aria-hidden="true" />
            </div>
            {habits.map((habit) => (
              <Habit habit={habit} key={`habit-${habit.title}`} />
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

export default connect(mapStateToProps)(DetailView);
