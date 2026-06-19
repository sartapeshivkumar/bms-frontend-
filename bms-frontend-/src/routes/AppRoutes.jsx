import { Route, Routes } from "react-router-dom";

import Building from "../pages/Building";
import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/"
        element={<Dashboard />}
      />

      <Route
        path="/buildings"
        element={<Building />}
      />
    </Routes>
  );
}

export default AppRoutes;