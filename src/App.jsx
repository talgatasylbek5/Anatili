// src/App.jsx
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import LessonView from "./components/LessonView";
import MultipleChoice from "./components/MultipleChoice";
import Leaderboard from "./components/Leaderboard";
import BadgeList from "./components/BadgeList";
import Game from "./components/Game";
import { UserProvider } from "./context/UserContext";
import AnimalGame from "./components/AnimalGame";
import FillBlankGame from "./components/FillBlankGame";
import MatchingGame from "./components/MatchingGame";
import TimerQuizGame from "./components/TimerQuizGame";
import Rules from "./components/Rules";
import Login from "./components/Login";

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <UserProvider>
      <Router>
        {/* МІНЕ СЕНІҢ КОД ОСЫ ЖЕРДЕ ТҰРУЫ КЕРЕК */}
        {!user ? (
          <Login onLogin={(username) => setUser(username)} />
        ) : (
          <div className="flex">
            <Sidebar />
            <div className="flex-1">
              <Header />
              <main className="p-6">
                <Routes>
                  <Route path="/" element={<LessonView />} />
                  <Route path="/game" element={<Game />} />
                  <Route path="/multiple-choice" element={<MultipleChoice />} />
                  <Route path="/fill-blank" element={<FillBlankGame />} />
                  <Route path="/leaderboard" element={<Leaderboard />} />
                  <Route path="/badges" element={<BadgeList />} />
                  <Route path="/animal" element={<AnimalGame />} />
                  <Route path="/matching" element={<MatchingGame />} />
                  <Route path="/timer-quiz" element={<TimerQuizGame />} />
                  <Route path="/rules" element={<Rules />} />
                </Routes>
              </main>
            </div>
          </div>
        )}
      </Router>
    </UserProvider>
  );
}

