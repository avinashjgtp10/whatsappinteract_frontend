import { Routes, Route, Navigate } from "react-router-dom"
import { useSelector } from "react-redux"

import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import Chat from "../pages/Chat"
import Chatbot from "../pages/Chatbot"
import NewCampaign from "../pages/NewCampaign"
import Templates from "../pages/Templates"
import KeywordRules from "../pages/KeywordRules"
import ConversationFlows from "../pages/ConversationFlows"
import AIContexts from "../pages/AIContexts"

import ProtectedRoute from "./ProtectedRoute"
import MainLayout from "../components/MainLayout"

export default function AppRouter() {
  const { isAuthenticated } = useSelector((state) => state.auth)

  return (
    <Routes>

      <Route
        path="/"
        element={
          isAuthenticated
            ? <Navigate to="/dashboard" replace />
            : <Navigate to="/login" replace />
        }
      />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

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

      <Route
        path="/campaigns"
        element={
          <ProtectedRoute>
            <MainLayout>
              <NewCampaign />
            </MainLayout>
          </ProtectedRoute>
        }
      />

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

      <Route
        path="/chatbot/ai"
        element={
          <ProtectedRoute>
            <MainLayout>
              <AIContexts />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
