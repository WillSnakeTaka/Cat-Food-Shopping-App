import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CatFactCarousel from "../components/CatFactCarousel";
import { fetchCatFacts } from "../features/api/catFactsSlice";

export default function ApiPage() {
  const dispatch = useDispatch();
  const { facts, status, error } = useSelector((state) => state.catFacts);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCatFacts());
    }
  }, [status, dispatch]);

  return (
    <section>
      <div className="card">
        <h2>External API Demo</h2>
        <p>
          This page uses AJAX (`fetch`) to request live data from <code>catfact.ninja</code> and
          insert it into the DOM.
        </p>
        <button onClick={() => dispatch(fetchCatFacts())}>Fetch New Facts</button>
      </div>
      {status === "loading" && <p className="status-card">Loading API data...</p>}
      {status === "failed" && <p className="error-text">{error}</p>}
      {status === "succeeded" && <CatFactCarousel facts={facts} />}
    </section>
  );
}
