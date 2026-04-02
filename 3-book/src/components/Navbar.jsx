import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="nav">
      <h2>📚 BookStore</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/favorites">❤️</Link>
      </div>
    </nav>
  )
}

export default Navbar