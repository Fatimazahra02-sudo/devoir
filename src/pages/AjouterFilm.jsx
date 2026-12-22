import { useState } from "react";

const vide = { titre: "", realisateur: "", annee: "", note: "", genre: "", image: "" };
const genres = ["Action", "Comédie", "Drame", "Romance", "Science-fiction", "Thriller", "Animation"];

function AjouterFilm({ onAjouter }) {
  const [form, setForm] = useState(vide);
  const [message, setMessage] = useState("");

  const changer = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setMessage("");
  };

  const valider = (e) => {
    e.preventDefault();
    onAjouter({ ...form, annee: Number(form.annee), note: Number(form.note) });
    setForm(vide);
    setMessage("Film ajouté avec succès.");
  };

  const champ = (name) => ({ name, value: form[name], onChange: changer, required: true });

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>
        {message && <div className="alert alert-success">{message}</div>}

        <form className="card card-body shadow-sm" onSubmit={valider}>
          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input className="form-control" {...champ("titre")} />
          </div>

          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input className="form-control" {...champ("realisateur")} />
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input type="number" min="1888" max="2100" className="form-control" {...champ("annee")} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input type="number" min="0" max="10" step="0.1" className="form-control" {...champ("note")} />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select className="form-select" {...champ("genre")}>
              <option value="">Choisir un genre</option>
              {genres.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label">URL de l'affiche *</label>
            <input type="url" className="form-control" placeholder="https://..." {...champ("image")} />
          </div>

          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="button" onClick={() => setForm(vide)}>
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AjouterFilm;