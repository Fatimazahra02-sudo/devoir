import { useState } from "react";
import FilmCard from "../components/FilmCard";

function Films({ films, favoris, onFavori, onSupprimer }) {
  const [recherche, setRecherche] = useState("");
  const resultats = films.filter((f) =>
    f.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3">
        <h2 className="mb-2">Liste des films</h2>
        <span className="text-secondary">{resultats.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        {recherche && (
  <button className="btn btn-outline-secondary" onClick={() => setRecherche("")}>
    Effacer
  </button>
)}
      </div>

      {resultats.length === 0 && <p>Aucun film trouvé.</p>}

      <div className="row g-3">
        {resultats.map((film) => (
          <div className="col-sm-6 col-lg-3" key={film.id}>
            <FilmCard
              film={film}
              estFavori={favoris.includes(film.id)}
              onFavori={onFavori}
              onSupprimer={onSupprimer}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Films;