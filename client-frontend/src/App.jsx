import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import AdminPanel from "./pages/AdminPanel";
import ChartsPages from "./pages/ChartsPages";
import UsersPage from "./pages/UsersPage";
import Charts2DPage from "./pages/Charts2DPage";
import Charts3DPage from "./pages/Charts3DPage";
import ChartsPie2DPage from "./pages/ChartsPie2DPage";
import ChartsPie3DPage from "./pages/ChartsPie3DPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import FileUpload from "./pages/FileUpload";
import HistoryPage from "./pages/HistoryPage";


export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Users */}
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Layout>
                <UsersPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Charts main page */}
        <Route
          path="/charts"
          element={
            <ProtectedRoute>
              <Layout>
                <ChartsPages />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Charts sub-pages */}
        <Route
          path="/charts/2d"
          element={
            <ProtectedRoute>
              <Layout>
                <Charts2DPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/charts/3d"
          element={
            <ProtectedRoute>
              <Layout>
                <Charts3DPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/chartsPie/2d"
          element={
            <ProtectedRoute>
              <Layout>
                <ChartsPie2DPage />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/chartsPie/3d"
          element={
            <ProtectedRoute>
              <Layout>
                <ChartsPie3DPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute >
              <Layout>
                <AdminPanel />
              </Layout>
            </ProtectedRoute>
          }
        />
         {/* File Upload */}
        <Route
          path="/fileupload"
          element={
            <ProtectedRoute >
              <Layout>
                <FileUpload />
              </Layout>
            </ProtectedRoute>
          }
        />
         {/* History */}
        <Route
          path="/history"
          element={
            <ProtectedRoute >
              <Layout>
                <HistoryPage />
              </Layout>
            </ProtectedRoute>
          }
        />  
      </Routes>
      
    </Router>
  );
}
