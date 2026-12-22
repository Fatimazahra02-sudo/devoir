import { Link, NavLink } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  const style = ({ isActive }) =>
    "nav-link" + (isActive ? " text-warning fw-bold" : "");

  return (
    <nav className="navbar navbar-dark bg-dark mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="text-warning">C</span>INÉ+
        </Link>
        <div className="navbar-nav flex-row flex-wrap gap-3">
          <NavLink className={style} to="/">Accueil</NavLink>
          <NavLink className={style} to="/films">Films</NavLink>
          <NavLink className={style} to="/ajouter">Ajouter</NavLink>
          <NavLink className={style} to="/favoris">
            Favoris <span className="badge bg-warning text-dark">{nombreFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;