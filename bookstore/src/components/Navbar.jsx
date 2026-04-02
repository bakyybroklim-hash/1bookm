function Navbar({ toggleCart, count }) {
  return (
    <nav className="nav">
      <h2>📚 BookStore</h2>

      <button onClick={toggleCart} className="butt1">
  🛒 {count > 0 ? `(${count})` : "(0)"}
</button>
    </nav>
  )
}

export default Navbar