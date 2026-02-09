import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/books" className="logo">
          <BookOpen size={24} />
          <span>BookLab</span>
        </Link>
      </div>
      <div className="navbar-links">
        <Link to="/books">Search</Link>
        <Link to="/subjects">Subjects</Link>
      </div>
    </nav>
  )
}

export default Navbar
