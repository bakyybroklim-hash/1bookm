function BookCard({ book, addToFav }) {
  return (
    <div className="card">
     <img
  src={book.image}
  width="100%"
  onError={(e) => (e.target.src = "https://via.placeholder.com/150")}
/>
      <h3>{book.title}</h3>
      <p>{book.price}</p>

      <button onClick={() => addToFav(book)} className="button">
        Сатып алуу
      </button>
    </div>
  )
}

export default BookCard