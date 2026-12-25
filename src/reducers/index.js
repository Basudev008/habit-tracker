import {
  TOGGLE_ADD_BUTTON,
  ADD_HABIT,
  DELETE_HABIT,
  TOGGLE_WEEK_DETAIL_VIEW,
  INITIALIZE_DATE_STATUS,
  UPDATE_DATE_STATUS,
  CLEAR_MESSAGE,
} from "../actions";

// Initial state with sample habits, navigation flags, and notification message
const initialState = {
  habits: [
    { title: "WorkOut", duration: 50, time: "16:40" },
    { title: "Reading", duration: 40, time: "18:40" },
    { title: "Sports", duration: 60, time: "19:40" },
  ],
  inAddPage: false,
  inWeekPage: false,
  message: null,
};

export default function habitTracker(state = initialState, action) {
  switch (action.type) {
    case TOGGLE_ADD_BUTTON:
      return {
        ...state,
        inAddPage: action.value,
      };
    case ADD_HABIT:
      return {
        ...state,
        habits: [action.habit, ...state.habits],
        message: "Habit added successfully!",
      };
    case DELETE_HABIT:
      return {
        ...state,
        habits: state.habits.filter((habit) => habit.title !== action.title),
        message: `Removed "${action.title}"`,
      };
    case TOGGLE_WEEK_DETAIL_VIEW:
      return {
        ...state,
        inWeekPage: action.status,
      };
    case INITIALIZE_DATE_STATUS: {
      const newHabits = state.habits.map((habit) => {
        if (habit.title === action.habit && !(action.date in habit)) {
          return {
            ...habit,
            [action.date]: "none",
          };
        }
        return habit;
      });
      return {
        ...state,
        habits: newHabits,
      };
    }
    case UPDATE_DATE_STATUS: {
      const updatedHabits = state.habits.map((habit) => {
        if (habit.title === action.habit) {
          return {
            ...habit,
            [action.date]: action.status,
          };
        }
        return habit;
      });
      return {
        ...state,
        habits: updatedHabits,
      };
    }
    case CLEAR_MESSAGE:
      return {
        ...state,
        message: null,
      };
    default:
      return state;
  }
}
