import { Link } from "react-router-dom"
import { useContext } from "react"
import { UserContext } from "../context/UserContext"

function Navbar() {
  const { user, setUser } = useContext(UserContext)

  function handleLogout() {
    localStorage.removeItem("user")
    setUser("")
  }

  return (
    <nav>
      <h2>🌿 Catalina Dev</h2>

      <div>
        <Link to="/">Inicio</Link>
        <Link to="/about">Sobre mí</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/login">Login</Link>
        <Link to="/admin">Admin</Link>
      </div>

      {user && (
        <div>
          <p>Hola, {user} 👋</p>

          <button onClick={handleLogout}>
            Salir
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar