import { useState } from "react"
import books from "../data/books"
import BookCard from "../components/BookCard"

function Home() {
  const [fav, setFav] = useState([])

  const addToFav = (book) => {
    let data = JSON.parse(localStorage.getItem("fav")) || []

    const exists = data.find(b => b.id === book.id)

    if (!exists) {
      data.push(book)
      localStorage.setItem("fav", JSON.stringify(data))
      setFav(data)
    }
  }

  return (
    <div className="container">
      <h1>📚 Китеп дүйнөсү</h1>

      <div className="grid">
        {books.map(b => (
          <BookCard
            key={b.id}
            book={b}
            addToFav={addToFav}
          />
        ))}
      </div>
    </div>
  )
}

export default Home