import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "../components/layout/DashboardLayout";

import Login from "../pages/auth/Login";

import Register from "../pages/auth/Register";

import Home from "../pages/home/Home";

import Dashboard from "../pages/dashboard/Dashboard";

import Interview from "../pages/interview/CreateInterview";

import InterviewDetails from "../pages/interview/InterviewDetails";

import Analytics from "../pages/analytics/Analytics";

import Settings from "../pages/settings/Settings";

import Coding from "../pages/coding/CodingWorkspace";

import ProtectedRoute from "./ProtectedRoute";

import InterviewSession from "../pages/interview/InterviewSession";

import InterviewResult from "../pages/interview/InterviewResult";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Protected Layout Routes */}

        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/interview" element={<Interview />} />

          <Route path="/interviews/:id" element={<InterviewDetails />} />

          <Route path="/interview/session/:id" element={<InterviewSession />} />

          <Route path="/interview/result/:id" element={<InterviewResult />} />

          <Route path="/analytics" element={<Analytics />} />

          <Route path="/coding" element={<Coding />} />

          <Route path="/coding/:id" element={<Coding />} />

          <Route path="/settings" element={<Settings />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
