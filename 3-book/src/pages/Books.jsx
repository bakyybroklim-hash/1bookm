import { useState } from "react"
import books from "../data/books"
import BookCard from "../components/BookCard"

function Books() {
  const [search, setSearch] = useState("")

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <input
        placeholder="Издөө..."
        onChange={(e)=>setSearch(e.target.value)}
        className="search"
      />

      <div className="grid">
        {filtered.map(b => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </div>
  )
}

export default Books