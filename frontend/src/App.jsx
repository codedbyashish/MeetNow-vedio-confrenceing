import React from 'react'
import { Toaster } from 'react-hot-toast'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import ProtectedLayout from './components/ProtectedLayout'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Pricing from './pages/Pricing'
import Session from './pages/Session'
import MeetingRoom from './pages/MeetingRoom'

function App() {
  return (
    <>
      <Toaster />
      <Routes>
        {/* Public Routes */}
        <Route path="/login/*" element={<Login mode="login" />} />
        <Route path="/register/*" element={<Login mode="register" />} />

        {/* Private Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/session" element={<Session />} />
          </Route>
          <Route path="/meeting/:meetingId" element={<MeetingRoom />} />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  )
}

export default App