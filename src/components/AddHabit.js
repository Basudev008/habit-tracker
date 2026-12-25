import React, { Component } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";

import { displayAddButton, addHabit } from "../actions";

class AddHabit extends Component {
  constructor() {
    super();
    this.state = {
      time: "",
      duration: "",
      title: "",
      error: "",
    };
  }

  componentDidMount() {
    this.props.dispatch(displayAddButton(true));
  }

  componentWillUnmount() {
    this.props.dispatch(displayAddButton(false));
  }

  addHabitToState = (e) => {
    e.preventDefault();
    const title = this.state.title.trim();
    const duration = Number(this.state.duration);
    const { time } = this.state;

    if (!title) {
      this.setState({ error: "Please enter a habit title." });
      return;
    }
    if (!duration || duration <= 0) {
      this.setState({ error: "Please enter a duration greater than 0 minutes." });
      return;
    }
    if (!time) {
      this.setState({ error: "Please select a scheduled time." });
      return;
    }

    const exists = this.props.state.habits.some(
      (habit) => habit.title.toLowerCase() === title.toLowerCase()
    );
    if (exists) {
      this.setState({ error: "A habit with this title already exists." });
      return;
    }

    this.props.dispatch(addHabit(title, duration, time));
    this.setState({ title: "", duration: "", time: "", error: "" });
  };

  handleChange = (field, value) => {
    this.setState({
      [field]: value,
      error: "",
    });
  };

  render() {
    const { title, duration, time, error } = this.state;

    return (
      <section className="panel add-habit-panel" aria-label="Add new habit">
        <div className="panel-header">
          <div>
            <h2>Add New Habit</h2>
            <p className="panel-subtitle">
              Define a clear title, daily duration, and target time.
            </p>
          </div>
          <Link to="/" className="btn btn-ghost">
            Back to List
          </Link>
        </div>

        <form className="add-habit-form" onSubmit={this.addHabitToState} noValidate>
          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          <div className="form-field">
            <label htmlFor="habit-title">Habit Title</label>
            <input
              id="habit-title"
              type="text"
              placeholder="e.g., Morning Walk"
              value={title}
              onChange={(e) => this.handleChange("title", e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="habit-duration">Duration (mins)</label>
              <input
                id="habit-duration"
                type="number"
                min="1"
                placeholder="e.g., 30"
                value={duration}
                onChange={(e) => this.handleChange("duration", e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="habit-time">Scheduled Time</label>
              <input
                id="habit-time"
                type="time"
                value={time}
                onChange={(e) => this.handleChange("time", e.target.value)}
              />
            </div>
          </div>

          <div className="form-actions">
            <Link to="/" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary">
              Add Habit
            </button>
          </div>
        </form>
      </section>
    );
  }
}

function mapStateToProps(state) {
  return { state };
}

export default connect(mapStateToProps)(AddHabit);
