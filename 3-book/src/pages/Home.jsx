import books from "../data/books"
import BookCard from "../components/BookCard"

function Home() {
  return (
    <div>
      <h1>📚 Китеп дүйнөсү</h1>

      <div className="grid">
        {books.map(b => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </div>
  )
}

export default Home