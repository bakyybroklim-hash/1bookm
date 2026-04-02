import { useEffect } from "react"
import bg from "../assets/1.png"

/* 📚 DATA */
const books = [
  { id: 1, title: "Саманчынын жолу", image: "https://narynlib.kg/media/books/images/2024/02/12/%D0%A1%D0%B0%D0%BC%D0%B0%D0%BD%D1%87%D1%8B%D0%BD%D1%8B%D0%BD_%D0%B6%D0%BE%D0%BB%D1%83_-_%D0%A7%D1%8B%D0%BD%D0%B3%D1%8B%D0%B7_%D0%90%D0%B9%D1%82%D0%BC%D0%B0%D1%82%D0%BE%D0%B2.jpg" },
  { id: 2, title: "Ак кеме", image: "https://bookhouse.kg/media/galleryphoto/2019/9/c7761f15-1144-4f64-929e-472450a1cd72.jpg.600x780_q94.jpg" },
  { id: 3, title: "Бир күн", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0YZ1ZG8sVLEBiFd-biif6UHg5ELfpeS6I0OvcqnzYaQ&s" },
]

/* CARD */
function BookCard({ book }) {
  return (
    <div className="card">
      <img src={book.image} />
      <h3>{book.title}</h3>
      <button className="button">Купить</button>
    </div>
  )
}

/* SPACE */
function SpaceEffects() {
  useEffect(() => {
    const planets = document.querySelectorAll(".planet")

    const move = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40
      const y = (e.clientY / window.innerHeight - 0.5) * 40

      planets.forEach((p, i) => {
        const speed = (i + 1) * 0.3
        p.style.transform = `translate(${x * speed}px, ${y * speed}px)`
      })
    }

    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  return (
    <>
      <div className="planet p1"></div>
      <div className="planet p2"></div>
      <div className="planet p3"></div>
      <div className="particles"></div>
    </>
  )
}

/* STAR */
function StarRain() {
  useEffect(() => {
    const create = () => {
      const s = document.createElement("div")
      s.className = "star"
      s.style.left = Math.random() * window.innerWidth + "px"

      document.body.appendChild(s)
      setTimeout(() => s.remove(), 4000)
    }

    const i = setInterval(create, 200)
    return () => clearInterval(i)
  }, [])

  return null
}

/* MAIN */
function Main() {
  return (
    <>
      <div className="bg" style={{ backgroundImage: `url(${bg})` }}></div>
      <div className="overlay"></div>

      <SpaceEffects />
      <StarRain />

      <nav className="nav">
        <h2>📚 BookStore</h2>
      </nav>

      <div className="container">
        <div className="grid">
          {books.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Main