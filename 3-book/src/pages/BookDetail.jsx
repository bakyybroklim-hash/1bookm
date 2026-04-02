import { useParams } from "react-router-dom"
import books from "../data/books"

function BookDetail() {
  const { id } = useParams()
  const book = books.find(b => b.id == id)

  const addToFav = () => {
    let fav = JSON.parse(localStorage.getItem("fav")) || []
    fav.push(book)
    localStorage.setItem("fav", JSON.stringify(fav))
  }

  return (
    <div>
      <img src={book.image} />
      <h2>{book.title}</h2>
      <p>{book.description}</p>
      <button onClick={addToFav}>❤️ Сактоо</button>
    </div>
  )
}

export default BookDetail