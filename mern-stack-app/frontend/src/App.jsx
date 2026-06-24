import React from "react";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ResourcePage from "./pages/ResourcePage.jsx";
import { resourceOrder } from "./config/resources.js";

function Shell({ children }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#211C14",
            color: "#F3EEE3",
            fontSize: "14px",
            borderRadius: "8px",
          },
        }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Shell><Dashboard /></Shell>} />

        {resourceOrder
          .filter((key) => key !== "users")
          .map((key) => (
            <Route
              key={key}
              path={`/${key}`}
              element={<Shell><ResourcePage resourceKey={key} /></Shell>}
            />
          ))}

        <Route
          path="/users"
          element={
            <ProtectedRoute adminOnly>
              <Layout>
                <ResourcePage resourceKey="users" />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Shell><Dashboard /></Shell>} />
      </Routes>
    </AuthProvider>
  );
}
