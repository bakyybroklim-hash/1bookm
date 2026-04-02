import { useEffect, useState } from "react"

function Favorites() {
  const [fav, setFav] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("fav")) || []
    setFav(data)
  }, [])

  const removeItem = (id) => {
    const updated = fav.filter(b => b.id !== id)
    setFav(updated)
    localStorage.setItem("fav", JSON.stringify(updated))
  }

  return (
    <div className="container">
      <h2>❤️ Favorites</h2>

      {fav.length === 0 ? (
        <p>Азырынча эч нерсе жок 😢</p>
      ) : (
        fav.map((b) => (
          <div
            key={b.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
              background: "#1e293b",
              padding: "10px",
              borderRadius: "10px"
            }}
          >
            <span>{b.title}</span>

            <button onClick={() => removeItem(b.id)}>
              ❌
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default Favorites