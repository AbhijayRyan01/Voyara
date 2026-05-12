import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import AuthPage from "../pages/AuthPage";

import TravelerHome from "../pages/TravelerHome";

import AgentDashboard from "../pages/AgentDashboard";

import ProtectedRoute from "../components/ProtectedRoute";

const AppRouter = () => {

  return (
    <BrowserRouter>

      <Routes>

        {/* AUTH */}
        <Route
          path="/"
          element={<AuthPage />}
        />



        {/* TRAVELER */}
        <Route
          path="/home"
          element={
            <ProtectedRoute role="traveler">
              <TravelerHome />
            </ProtectedRoute>
          }
        />



        {/* AGENT */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="agent">
              <AgentDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRouter;