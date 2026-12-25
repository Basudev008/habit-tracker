import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import DetailView from "./DetailView";
import AddHabit from "./AddHabit";
import WeeklyView from "./WeeklyView";

function App() {
  return (
    <div className="app-shell">
      <div className="App">
        <Router>
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route exact path="/" element={<DetailView />} />
              <Route exact path="/add-habit" element={<AddHabit />} />
              <Route exact path="/week" element={<WeeklyView />} />
            </Routes>
          </main>
        </Router>
      </div>
    </div>
  );
}

export default App;
