import { useState } from "react";

export default function CatFactCarousel({ facts }) {
  const [index, setIndex] = useState(0);

  if (!facts.length) return null;

  const current = facts[index % facts.length];

  function previous() {
    setIndex((value) => (value - 1 + facts.length) % facts.length);
  }

  function next() {
    setIndex((value) => (value + 1) % facts.length);
  }

  return (
    <section className="card">
      <h3>Cat Fact Carousel</h3>
      <p>{current.fact}</p>
      <p className="muted">Length: {current.length}</p>
      <div className="row">
        <button className="ghost-btn" onClick={previous}>Previous</button>
        <button onClick={next}>Next</button>
      </div>
    </section>
  );
}
