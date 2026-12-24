import { useEffect, useState } from "react";
import { Card } from "./engine/definitions";
import { CardWidget } from "./widgets/card";
import { Visitor } from "./engine/visitor";
import { CardWidget as VisitorWidget } from "./widgets/visitor";
import "./App.css";
// import { uuid } from 'uuidv4';

function App() {
  const [cards, setCards] = useState<Card[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [gridSize] = useState<[number, number]>([4, 3]);
  const [gridWidth, gridHeight] = gridSize;


  useEffect(() => {
    Promise.all([
      fetch("./cards.json").then(response => {
        if (!response.ok) {
          throw new Error("Failed to load cards.json");
        }
        return response.json();
      }),
      fetch("./visitors.json").then(response => {
        if (!response.ok) {
          throw new Error("Failed to load visitors.json");
        }
        return response.json();
      }),
    ])
      .then(([cardsJson, visitorsJson]) => {
        setCards(cardsJson.map(Card.fromJSON));
        setVisitors(visitorsJson.map(Visitor.fromJSON));
      })
      .catch(error => setError(error instanceof Error ? error.message : String(error)))
      .finally(() => setIsLoading(false));
  }, []);

  if (error != null) return <p className="card-page__message" role="alert">Unable to load cards: {error}</p>
  if (isLoading) return <p className="card-page__message" role="status">Loading cards…</p>

  return (
    <main className="card-page">
      <header style={{ height: "60px", width: "100%", backgroundColor: "black" }} />
      <section className="visitor-section" aria-labelledby="visitors-heading">
        <h2 id="visitors-heading">Visitors</h2>
        <div className="visitor-grid">
          {visitors.slice(0, 4).map((visitor, index) => (
            <VisitorWidget key={index} card={visitor} />
          ))}
        </div>
      </section>
      <section
        className="card-grid"
        style={{
          gridTemplateColumns: `repeat(${gridWidth}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${gridHeight}, minmax(0, 1fr))`,
        }}
      >
        {cards.slice(0, gridWidth * gridHeight).map((card, index) => (
          <CardWidget key={index} card={card} />
        ))}
      </section>
    </main>
  )
}

export default App
