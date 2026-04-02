import { useEffect, useRef } from "react"

function StarRain() {
  const containerRef = useRef(null)

  useEffect(() => {
    const create = () => {
      const s = document.createElement("div")
      s.className = "star"
      s.style.left = Math.random() * window.innerWidth + "px"
      s.style.animationDuration = 2 + Math.random() * 3 + "s"

      containerRef.current.appendChild(s)
      setTimeout(() => s.remove(), 4000)
    }

    const i = setInterval(create, 100)
    return () => clearInterval(i)
  }, [])

  return <div ref={containerRef}></div>
}

export default StarRain