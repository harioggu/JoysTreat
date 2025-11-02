import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { Menu, X, ShoppingBag } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => location.pathname === path

  const handleAnchorClick = (e, anchorId) => {
    e.preventDefault()
    // If we're not on the home page, navigate there first
    if (location.pathname !== '/') {
      navigate('/')
      // Wait for navigation then scroll
      setTimeout(() => {
        const element = document.getElementById(anchorId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    } else {
      // We're already on home, just scroll
      const element = document.getElementById(anchorId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-terracotta-dark/90 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
            <ShoppingBag className="h-8 w-8 text-golden" />
            <span className="text-2xl font-bold text-golden font-dancing">
              Joys Treat
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                isActive('/')
                  ? 'text-golden font-semibold'
                  : 'text-white hover:text-golden'
              }`}
            >
              Home
            </Link>
            <Link
              to="/plans"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                isActive('/plans')
                  ? 'text-golden font-semibold'
                  : 'text-white hover:text-golden'
              }`}
            >
              Plans
            </Link>
            <button
              onClick={(e) => handleAnchorClick(e, 'gallery')}
              className="px-3 py-2 rounded-md text-sm font-medium text-white hover:text-golden transition-all"
            >
              Gallery
            </button>
            <button
              onClick={(e) => handleAnchorClick(e, 'about')}
              className="px-3 py-2 rounded-md text-sm font-medium text-white hover:text-golden transition-all"
            >
              About
            </button>
            <button
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className="px-3 py-2 rounded-md text-sm font-medium text-white hover:text-golden transition-all"
            >
              Contact
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-white hover:text-golden"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-terracotta-dark shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-golden"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/plans"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-golden"
              onClick={() => setIsOpen(false)}
            >
              Plans
            </Link>
            <button
              onClick={(e) => handleAnchorClick(e, 'gallery')}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-golden w-full text-left"
            >
              Gallery
            </button>
            <button
              onClick={(e) => handleAnchorClick(e, 'about')}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-golden w-full text-left"
            >
              About
            </button>
            <button
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:text-golden w-full text-left"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

