import { useState } from "react"
import books from "../data/books"
import BookCard from "../components/BookCard"

function Books() {
  const [search, setSearch] = useState("")

  const addToFav = (book) => {
    let fav = JSON.parse(localStorage.getItem("fav")) || []

    const exists = fav.find(b => b.id === book.id)

    if (!exists) {
      fav.push(book)
      localStorage.setItem("fav", JSON.stringify(fav))
    }
  }

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="container">

      <input
        placeholder="Издөө..."
        onChange={(e)=>setSearch(e.target.value)}
        className="search"
      />

      <div className="grid">
        {filtered.map(b => (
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

export default Books