import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import filmsDepart from "./data/films";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

function App() {
  const [films, setFilms] = useState(filmsDepart);
  const [favoris, setFavoris] = useState([]);

  const ajouterFilm = (film) =>
    setFilms([...films, { ...film, id: Date.now() }]);

  const basculerFavori = (id) =>
    setFavoris(
      favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]
    );

  const supprimerFilm = (id) => {
    const i = films.findIndex((f) => f.id === id);
    setFilms([...films.slice(0, i), ...films.slice(i + 1)]);
    setFavoris(favoris.filter((f) => f !== id));
  };

  return (
    <>
      <Navbar nombreFavoris={favoris.length} />
      <div className="container">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />
          <Route
            path="/films"
            element={
              <Films
                films={films}
                favoris={favoris}
                onFavori={basculerFavori}
                onSupprimer={supprimerFilm}
              />
            }
          />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route
            path="/favoris"
            element={
              <Favoris films={films} favoris={favoris} onFavori={basculerFavori} />
            }
          />
        </Routes>
      </div>
      <footer className="text-center text-secondary small border-top bg-white py-3 mt-5">
        CINÉ+ - Exercice de pratique React JS
      </footer>
    </>
  );
}

export default App;