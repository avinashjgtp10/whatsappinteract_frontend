import { Routes, Route, Navigate } from "react-router-dom"
import { useSelector } from "react-redux"

import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import Chat from "../pages/Chat"
import NewCampaign from "../pages/NewCampaign"
import Templates from "../pages/Templates"
import Chatbot from "../pages/Chatbot"
import KeywordRules from "../pages/KeywordRules"
import ConversationFlows from "../pages/ConversationFlows" // ✅ ADD

import ProtectedRoute from "./ProtectedRoute"
import MainLayout from "../components/MainLayout"

export default function AppRouter() {
  const { isAuthenticated } = useSelector((state) => state.auth)

  return (
    <Routes>

      {/* ROOT */}
      <Route
        path="/"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Navigate to="/login" replace />
        }
      />

      {/* PUBLIC */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Login />
        }
      />

      <Route path="/register" element={<Register />} />

      {/* DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Dashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* CHAT */}
      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Chat />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* CHATBOT HOME */}
      <Route
        path="/chatbot"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Chatbot />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* KEYWORD RULES */}
      <Route
        path="/chatbot/keywords"
        element={
          <ProtectedRoute>
            <MainLayout>
              <KeywordRules />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* ✅ CONVERSATION FLOWS */}
      <Route
        path="/chatbot/flows"
        element={
          <ProtectedRoute>
            <MainLayout>
              <ConversationFlows />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* CAMPAIGN */}
      <Route
        path="/campaign/new"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NewCampaign />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* TEMPLATES */}
      <Route
        path="/templates"
        element={
          <ProtectedRoute>
            <MainLayout>
              <Templates />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* FALLBACK */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}
