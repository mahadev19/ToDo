import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Navigate, Route, Routes } from 'react-router'
import Background from './components/Background.jsx'
import CursorEffect from './components/CursorEffect.jsx'
import Navbar from './components/Navbar.jsx'
import ServerMessage from './components/ServerMessage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import SignUpPage from './pages/SignUpPage.jsx'
import TaskDetailPage from './pages/TaskDetailPage.jsx'
import TasksPage from './pages/TasksPage.jsx'
import { clearSession, getSession, saveSession } from './session.js'

function App() {
  // The logged in user, or null.
  const [user, setUser] = useState(getSession()?.user ?? null)
  const queryClient = useQueryClient()

  function logIn(session) {
    saveSession(session)
    setUser(session.user)
  }

  function logOut() {
    clearSession()
    setUser(null)
    // Forget the loaded tasks, so the next user never sees them.
    queryClient.clear()
  }

  // Tasks pages need a user; the log in and sign up pages are for visitors.
  const forUser = (page) => (user ? page : <Navigate to="/login" replace />)
  const forVisitor = (page) => (user ? <Navigate to="/" replace /> : page)

  return (
    <div className="isolate min-h-dvh bg-white text-neutral-900">
      <Background />
      <CursorEffect />
      <Navbar user={user} onLogout={logOut} />
      {/* The bottom margin on phones keeps content clear of the bottom bar. */}
      <main
        className={`mx-auto mt-4 mb-24 w-[calc(100%-2rem)] border border-neutral-300 bg-white px-4 py-6 sm:my-10 sm:px-6 sm:py-8 ${
          user ? 'max-w-5xl' : 'max-w-lg'
        }`}
      >
        <ServerMessage />
        <Routes>
          <Route path="/" element={forUser(<TasksPage />)} />
          <Route path="/tasks/:id" element={forUser(<TaskDetailPage />)} />
          <Route path="/signup" element={forVisitor(<SignUpPage />)} />
          <Route
            path="/login"
            element={forVisitor(<LoginPage onLogin={logIn} />)}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
