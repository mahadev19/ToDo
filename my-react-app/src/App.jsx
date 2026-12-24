import { Route, Routes } from 'react-router'
import CursorEffect from './components/CursorEffect.jsx'
import Navbar from './components/Navbar.jsx'
import ServerMessage from './components/ServerMessage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import TaskDetailPage from './pages/TaskDetailPage.jsx'
import TasksPage from './pages/TasksPage.jsx'

function App() {
  return (
    <div className="min-h-dvh bg-white text-neutral-900">
      <CursorEffect />
      <Navbar />
      {/* The bottom padding on phones keeps content clear of the bottom bar. */}
      <main className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 sm:py-10">
        <ServerMessage />
        <Routes>
          <Route path="/" element={<TasksPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
