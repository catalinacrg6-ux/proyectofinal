import { useState, useEffect } from "react"
import { posts as initialPosts } from "../data/posts"
import "./Blog.css"

function Blog() {
  // 📦 Cargar posts guardados o usar los iniciales
  const [posts, setPosts] = useState(() => {
    const savedPosts = localStorage.getItem("posts")

    return savedPosts
      ? JSON.parse(savedPosts)
      : initialPosts
  })

  // 📝 Estados del formulario
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  // ✏️ Estado para saber si estamos editando
  const [editingId, setEditingId] = useState(null)

  // 💾 Guardar automáticamente cuando cambien los posts
  useEffect(() => {
    localStorage.setItem(
      "posts",
      JSON.stringify(posts)
    )
  }, [posts])

  // ➕ CREAR o ✏️ EDITAR
  function handleSubmit(e) {
    e.preventDefault()

    if (editingId) {
      const updatedPosts = posts.map(post =>
        post.id === editingId
          ? { ...post, title, content }
          : post
      )

      setPosts(updatedPosts)
      setEditingId(null)

    } else {
      const newPost = {
        id: Date.now(),
        title,
        content
      }

      setPosts(prevPosts => [newPost, ...prevPosts])
    }

    setTitle("")
    setContent("")
  }

  // ❌ BORRAR
  function handleDelete(id) {
    const updatedPosts = posts.filter(
      post => post.id !== id
    )

    setPosts(updatedPosts)
  }

  // ✏️ EMPEZAR A EDITAR
  function startEdit(post) {
    setEditingId(post.id)
    setTitle(post.title)
    setContent(post.content)
  }

  return (
    <main className="blog">
      <h1>Mi Blog</h1>

      <form className="blog-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Contenido"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button>
          {editingId
            ? "Guardar cambios"
            : "Crear post"}
        </button>
      </form>

      {posts.map(post => (
        <article className="post-card" key={post.id}>
          <h2>{post.title}</h2>

          <p>{post.content}</p>

          <button
            onClick={() => startEdit(post)}
          >
            Editar
          </button>

          <button
            onClick={() => handleDelete(post.id)}
          >
            Eliminar
          </button>
        </article>
      ))}
    </main>
  )
}

export default Blog