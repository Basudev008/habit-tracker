import React, { Component } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";

import { displayAddButton, clearMessage } from "../actions";

class Navbar extends Component {
  constructor(props) {
    super(props);
    this.toastTimer = null;
  }

  componentDidUpdate(prevProps) {
    const prevMsg = prevProps.state.message;
    const currMsg = this.props.state.message;
    if (currMsg && currMsg !== prevMsg) {
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.props.dispatch(clearMessage());
      }, 3000);
    }
  }

  componentWillUnmount() {
    if (this.toastTimer) clearTimeout(this.toastTimer);
  }

  handleInAddPage = () => {
    this.props.dispatch(displayAddButton(true));
  };

  render() {
    const { inAddPage, inWeekPage, message } = this.props.state;

    return (
      <>
        <header className="navbar">
          <Link to="/" className="brand">
            <span className="brand-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="36" height="36">
                <defs>
                  <linearGradient id="brandBg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2a8a73" />
                    <stop offset="100%" stopColor="#175748" />
                  </linearGradient>
                </defs>
                <rect width="64" height="64" rx="16" fill="url(#brandBg)" />
                <circle
                  cx="32"
                  cy="32"
                  r="18"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.28"
                  strokeWidth="5"
                />
                <path
                  d="M32 14 A18 18 0 1 1 16.4 41"
                  fill="none"
                  stroke="#a7f3d0"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M24 32.5 L29.8 38.3 L41 26"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-title">Habit Tracker</span>
              <span className="brand-subtitle">Daily focus &amp; weekly streaks</span>
            </span>
          </Link>

          <nav className="nav-buttons" aria-label="Primary navigation">
            {!inWeekPage ? (
              <Link to="/week" className="btn btn-secondary">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Week View</span>
              </Link>
            ) : (
              <Link to="/" className="btn btn-secondary">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="8" y1="6" x2="21" y2="6" />
                  <line x1="8" y1="12" x2="21" y2="12" />
                  <line x1="8" y1="18" x2="21" y2="18" />
                  <line x1="3" y1="6" x2="3.01" y2="6" />
                  <line x1="3" y1="12" x2="3.01" y2="12" />
                  <line x1="3" y1="18" x2="3.01" y2="18" />
                </svg>
                <span>Detail View</span>
              </Link>
            )}

            {!inAddPage && (
              <Link
                to="/add-habit"
                className="btn btn-primary"
                onClick={this.handleInAddPage}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>Add Habit</span>
              </Link>
            )}
          </nav>
        </header>

        {message && (
          <div className="notification" role="status" aria-live="polite">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{message}</span>
          </div>
        )}
      </>
    );
  }
}

function mapStateToProps(state) {
  return { state };
}

export default connect(mapStateToProps)(Navbar);
