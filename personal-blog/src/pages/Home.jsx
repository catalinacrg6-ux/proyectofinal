function Home() {
  return (
    <main>
      <section className="hero">
        <h1>Hola, soy Catalina 👋</h1>

        <p>
          Desarrolladora web en formación. Me gusta crear
          proyectos limpios, funcionales y modernos.
        </p>

        <button>Ver mis proyectos</button>
      </section>

      <section className="skills">
        <h2>💻 Tecnologías que estoy aprendiendo</h2>

        <div className="skills-grid">
          <div className="skill-card">
            🌐 HTML
          </div>

          <div className="skill-card">
            🎨 CSS
          </div>

          <div className="skill-card">
            ⚡ JavaScript
          </div>

          <div className="skill-card">
            ⚛️ React
          </div>
        </div>
      </section>

      <section className="objetivo">
        <h2>🎯 Mi objetivo</h2>

        <p>
          Seguir creciendo como desarrolladora, crear proyectos
          cada vez más completos y construir una carrera en el
          mundo de la tecnología.
        </p>
      </section>
    </main>
  )
}

export default Home