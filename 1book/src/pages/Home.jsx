import { useState } from "react"
import { books } from "../data/books"
import BookCard from "../components/BookCard"

function Home({ favorites, setFavorites }) {
  const [search, setSearch] = useState("")

  // ❤️ favorites кошуу
  const addToFav = (book) => {
    setFavorites([...favorites, book])
  }

  // 🔍 фильтр
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="home fade-in">
      
      <h1>📚 Book Store</h1>

      <h2>❤️ Favorites: {favorites.length}</h2>

      {/* 🔍 SEARCH */}
      <div className="searchBox">
        <input
          type="text"
          placeholder="Найди книгу..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 📚 BOOKS */}
      <div className="grid">
        {filteredBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            addToFav={addToFav}
          />
        ))}
      </div>

    </div>
  )
}

export default Home