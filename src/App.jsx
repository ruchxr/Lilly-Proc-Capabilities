import "./App.css";

function App() {
  const cards = [
    {
      title: "AUXO",
      image: "https://i.ibb.co/S7rKq0JZ/Screenshot-2025-10-31-182442.png",
      link: "https://auxo-frontend-app-dev.auxo.tech/login",
    },
    {
      title: "Super Coach",
      image: "https://i.ibb.co/NdqDyxXN/superman.png",
      link: "https://super-coach-procdna.vercel.app/",
    },
    {
      title: "Digital Twin",
      image: "https://i.ibb.co/Nntdwc70/image-2.jpg",
      link: "https://digital-twin-procdna.vercel.app/",
    },
    {
      title: "Synthetic Persona",
      image: "https://i.postimg.cc/52Dk3nzC/med-persona.png",
      link: "https://medpersona.auxo.tech/login?from=%2F"
    }
  ];

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h3>ProcDNA DEMOs for Lilly</h3>
      </header>

      {/* Card Section */}
      <main className="card-section">
        {cards.map((card) => (
          <a
            key={card.title}
            href={card.link}
            target="_blank"
            rel="noopener noreferrer"
            className="card"
          >
            <img src={card.image} alt={card.title} className="card-image" />
            <h2 className="card-title">{card.title}</h2>
          </a>
        ))}
      </main>
    </div>
  );
}

export default App;
