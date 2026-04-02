import { useEffect, useState } from "react"

function Favorites() {
  const [fav, setFav] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("fav")) || []
    setFav(data)
  }, [])

  return (
    <div>
      <h2>❤️ Favorites</h2>

      {fav.map((b, i) => (
        <p key={i}>{b.title}</p>
      ))}
    </div>
  )
}

export default Favorites