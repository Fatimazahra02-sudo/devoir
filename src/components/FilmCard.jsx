function FilmCard({ film, estFavori, onFavori, onSupprimer }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={film.image} alt={film.titre} className="card-img-top" />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{film.titre}</h5>
        <div className="text-secondary small">{film.realisateur}</div>
        <div className="small">{film.annee} · {film.genre}</div>
        <div className="mb-3">
          <i className="bi bi-star-fill text-warning"></i> {film.note}/10
        </div>

        <div className="mt-auto d-flex justify-content-between">
          <button
            className={`btn btn-sm ${estFavori ? "btn-outline-danger" : "btn-outline-secondary"}`}
            onClick={() => onFavori(film.id)}
          >
            <i className={estFavori ? "bi bi-heart-fill" : "bi bi-heart"}></i> Favori
          </button>

          {onSupprimer && (
            <button className="btn btn-sm btn-danger" onClick={() => onSupprimer(film.id)}>
              <i className="bi bi-trash"></i> Supprimer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilmCard;