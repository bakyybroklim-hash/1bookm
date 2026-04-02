import { useState, useEffect } from "react"
import bg from "../assets/1.png"

import Navbar from "../components/Navbar"
import BookCard from "../components/BookCard"
import StarRain from "../components/StarRain"

const books = [
  { id: 1, title: "Саманчынын жолу", price: "$10", image: "https://narynlib.kg/media/books/images/2024/02/12/%D0%A1%D0%B0%D0%BC%D0%B0%D0%BD%D1%87%D1%8B%D0%BD%D1%8B%D0%BD_%D0%B6%D0%BE%D0%BB%D1%83_-_%D0%A7%D1%8B%D0%BD%D0%B3%D1%8B%D0%B7_%D0%90%D0%B9%D1%82%D0%BC%D0%B0%D1%82%D0%BE%D0%B2.jpg" },
  { id: 2, title: "Ак кеме", price: "$20", image: "https://bookhouse.kg/media/galleryphoto/2019/9/c7761f15-1144-4f64-929e-472450a1cd72.jpg.600x780_q94.jpg" },
  { id: 3, title: "Кылым карытар бир күн", price: "$15", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0YZ1ZG8sVLEBiFd-biif6UHg5ELfpeS6I0OvcqnzYaQ&s" },
]

function Main() {
  const [favorites, setFavorites] = useState([])
  const [showCart, setShowCart] = useState(false)

  // 📦 localStorageдан окуу
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("fav")) || []
    setFavorites(data)
  }, [])

  const addToFav = (book) => {
    let data = JSON.parse(localStorage.getItem("fav")) || []

    const exists = data.find(b => b.id === book.id)

    if (!exists) {
      data.push(book)
      localStorage.setItem("fav", JSON.stringify(data))
      setFavorites(data)
    }
  }

  const removeFromFav = (id) => {
    const updated = favorites.filter(b => b.id !== id)
    localStorage.setItem("fav", JSON.stringify(updated))
    setFavorites(updated)
  }

  return (
    <>
      <div className="bg" style={{ backgroundImage: `url(${bg})` }}></div>
      <div className="overlay"></div>

      <StarRain />

      <Navbar toggleCart={() => setShowCart(!showCart)} count={favorites.length} />

      <div className="container">

        <div className="grid">
          {books.map((b) => (
            <BookCard key={b.id} book={b} addToFav={addToFav} />
          ))}
        </div>

        {showCart && (
          <div style={{
            marginTop: "30px",
            padding: "15px",
            background: "rgba(0,0,0,0.6)",
            borderRadius: "10px"
          }}>
            <h2>🛒 СИЗДИН ТАНДООҢУЗ</h2>

            {favorites.length === 0 ? (
              <p>Кечиресиз сиз китеп тандаган жоксуз</p>
            ) : (
              favorites.map((b) => (
                <div key={b.id} style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>{b.title} - {b.price}</p>
                  <button onClick={() => removeFromFav(b.id)}>❌</button>
                </div>
              ))
            )}
          </div>
        )}

      </div>
    </>
  )
}

export default Main