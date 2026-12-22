import { Link } from "react-router-dom";

function Accueil() {
  return (
    <div className="text-center py-5">
      <h1 className="display-5 fw-bold">Bienvenue sur CINÉ+</h1>
      <p className="lead">Votre petite application de gestion de films.</p>
      <p>Nombre de films dans la collection : <strong>5 (a modifier)</strong></p>
      <Link to="/films" className="btn btn-primary">Voir les films</Link>
    </div>
  );
}
export default Accueil;