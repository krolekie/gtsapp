
export default function Home() {
  const worlds = [
    {
      name: "Fantasy",
      description: "Explore a magical world.",
      emoji: "🏰",
    },
    {
      name: "Modern World",
      description: "Discover a contemporary world.",
      emoji: "🏙️",
    },
    {
      name: "Anthropomorphic Animals",
      description: "Explore an extraordinary world.",
      emoji: "🌿",
    },
  ];

  return (
    <main style={{
      minHeight: "100vh",
      background: "#0b0d14",
      color: "#ffffff",
      fontFamily: "Arial, sans-serif",
      padding: "40px",
    }}>
      <header style={{
        borderBottom: "1px solid #30303e",
        paddingBottom: "20px",
      }}>
        <h2>GTSPlay - Replika</h2>
      </header>

      <section style={{
        textAlign: "center",
        padding: "70px 20px",
      }}>
        <h1 style={{
          fontSize: "48px",
          color: "#b69cff",
        }}>
          Explore New Worlds
        </h1>

        <p>Choose your world and discover a new adventure.</p>

        <p style={{ color: "#76e5a0" }}>
          Local server is working correctly!
        </p>
      </section>

      <h2>Explore Worlds</h2>

      <section style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
        gap: "20px",
      }}>
        {worlds.map((world) => (
          <article key={world.name} style={{
            background: "#191c28",
            border: "1px solid #303444",
            borderRadius: "16px",
            padding: "30px",
          }}>
            <div style={{ fontSize: "50px" }}>
              {world.emoji}
            </div>

            <h2>{world.name}</h2>
            <p>{world.description}</p>

            <button disabled style={{
              background: "#8b5cf6",
              color: "white",
              padding: "12px 20px",
              border: "none",
              borderRadius: "8px",
              marginTop: "15px",
              width: "100%",
            }}>
              Coming soon
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}
