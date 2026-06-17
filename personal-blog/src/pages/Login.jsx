import { useState, useContext } from "react"
import { UserContext } from "../context/UserContext"

function Login() {
  const [username, setUsername] = useState("")

  const { setUser } = useContext(UserContext)

  function handleSubmit(e) {
    e.preventDefault()

    localStorage.setItem("user", username)

    setUser(username)

    alert("Login correcto")
  }

  function handleLogout() {
    localStorage.removeItem("user")

    setUser("")

    alert("Sesión cerrada")
  }

  return (
    <main>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tu nombre"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button type="submit">
          Entrar
        </button>

        <button
          type="button"
          onClick={handleLogout}
        >
          Salir
        </button>
      </form>
    </main>
  )
}

export default Login