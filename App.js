function App() {
  const [contador, setContador] = React.useState(0);

  return (
    <div className="container">
      <Greetings name="React class" />

      <p>
        Questo componente si trova nel file <strong>App.js</strong>, ma il
        titolo proviene da <strong>Greetings.jsx</strong>.
      </p>

      <button onClick={() => setContador(contador + 1)}>
        Cliques: {contador}
      </button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
