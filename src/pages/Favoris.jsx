import FilmCard from "../components/FilmCard";

function Favoris({ films, favoris, onfavori }) {
    const liste = films.filter((f) => favoris.includes(f.id));


  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
     {liste.length === 0 && <p> Aucun favori pour le moment.</p>}
        <div className="row  g-3">
            {liste.map((film) => (
                <div className="col-sm-6 col-lg-3" key={film.id}>
                    <FilmCard film={film} estFavori={true} onfavori={onfavori} />
                </div>
            ))}
        </div>
    </div>
  );
}
export default Favoris;