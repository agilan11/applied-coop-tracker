import { useEffect, useRef, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import { authApi } from "./api/client.js";
import NavBar from "./components/NavBar/NavBar.jsx";
import HomePage from "./components/HomePage/HomePage.jsx";
import LoginPage from "./components/LoginPage/LoginPage.jsx";
import RequireAuth from "./components/RequireAuth/RequireAuth.jsx";
import ApplicationsPage from "./components/ApplicationsPage/ApplicationsPage.jsx";
import StatsPage from "./components/StatsPage/StatsPage.jsx";
import QuestionsPage from "./components/QuestionsPage/QuestionsPage.jsx";
import QuestionDetail from "./components/QuestionDetail/QuestionDetail.jsx";
import QuestionForm from "./components/QuestionForm/QuestionForm.jsx";
import Footer from "./components/Footer/Footer.jsx";
import NotFound from "./components/NotFound/NotFound.jsx";

// Elements are created before RequireAuth decides what to render, so the
// question form is only created once there is a user (its user prop is
// required). `false` still counts as RequireAuth's required child.
export default function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const navigate = useNavigate();
  const mainRef = useRef(null);

  // On first load, ask the server whether a session already exists.
  useEffect(() => {
    authApi
      .me()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setCheckingSession(false));
  }, []);

  async function handleLogout() {
    await authApi.logout();
    setUser(null);
    navigate("/");
    // The Log out button is gone, so keep keyboard focus on the page.
    mainRef.current?.focus();
  }

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      {!checkingSession && <NavBar user={user} onLogout={handleLogout} />}
      <main id="main-content" tabIndex={-1} ref={mainRef}>
        {checkingSession ? (
          <p className="page muted">Loading…</p>
        ) : (
          <Routes>
            <Route path="/" element={<HomePage user={user} />} />
            <Route path="/login" element={<LoginPage onLogin={setUser} />} />
            <Route
              path="/applications"
              element={
                <RequireAuth user={user}>
                  <ApplicationsPage />
                </RequireAuth>
              }
            />
            <Route
              path="/stats"
              element={
                <RequireAuth user={user}>
                  <StatsPage />
                </RequireAuth>
              }
            />
            <Route path="/questions" element={<QuestionsPage user={user} />} />
            <Route
              path="/questions/new"
              element={
                <RequireAuth user={user}>
                  {Boolean(user) && <QuestionForm user={user} />}
                </RequireAuth>
              }
            />
            <Route
              path="/questions/:id"
              element={<QuestionDetail user={user} />}
            />
            <Route
              path="/questions/:id/edit"
              element={
                <RequireAuth user={user}>
                  {Boolean(user) && <QuestionForm user={user} />}
                </RequireAuth>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
      <Footer />
    </>
  );
}
