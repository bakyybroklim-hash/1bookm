import { Link } from "react-router-dom"

function BookCard({ book }) {
  return (
    <div className="card">
      <img src={book.image} />
      <h3>{book.title}</h3>
      <p>{book.price}</p>
      <Link to={`/book/${book.id}`}>Көрүү</Link>
    </div>
  )
}

export default BookCard