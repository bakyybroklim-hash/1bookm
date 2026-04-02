import BookCard from "../components/BookCard"

function Favorites({ favorites }) {
  return (
    <div className="home">
      <h1>❤️ Favorites</h1>

      {favorites.length === 0 ? (
        <p>Пока нет избранных книг</p>
      ) : (
        <div className="grid">
          {favorites.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites