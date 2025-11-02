import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Plans from './pages/Plans'
import Footer from './components/Footer'
import { ToastProvider } from './components/Toast'

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen bg-terracotta">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plans" element={<Plans />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </ToastProvider>
  )
}

export default App

