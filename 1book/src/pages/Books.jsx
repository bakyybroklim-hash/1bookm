import { useState } from "react"
import { books } from "../data/books"
import BookCard from "../components/BookCard"

function Books() {
  const [favorites, setFavorites] = useState([])

  const addToFav = (book) => {
    setFavorites([...favorites, book])
  }

  return (
    <div className="home">
      <h1>All Books</h1>

      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} addToFav={addToFav} />
        ))}
      </div>
    </div>
  )
}

export default Books