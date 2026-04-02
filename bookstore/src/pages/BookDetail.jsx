import { useParams } from "react-router-dom"
import books from "../data/books"

function BookDetail() {
  const { id } = useParams()
  const book = books.find(b => b.id == id)

  // ❗ эгер табылбаса
  if (!book) {
    return <h2>Китеп табылган жок ❌</h2>
  }

  const addToFav = () => {
    let fav = JSON.parse(localStorage.getItem("fav")) || []

    // ❗ duplicate текшерүү
    const exists = fav.find(b => b.id === book.id)

    if (!exists) {
      fav.push(book)
      localStorage.setItem("fav", JSON.stringify(fav))
    }
  }

  return (
    <div className="container">
      <img src={book.image} width="200" />
      <h2>{book.title}</h2>
      <p>{book.description || "Описание жок"}</p>

      <button onClick={addToFav}>
        ❤️ Сактоо
      </button>
    </div>
  )
}

export default BookDetail