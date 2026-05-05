import { useParams } from "react-router-dom";
import moviesData from "./Descript";
import "./MovieDetail.css";

function MovieDetail() {
  const { id } = useParams();
  console.log("URL id:", id);
console.log("Movies:", moviesData);

 
  const movie = moviesData.find((m) => m.id === Number(id));
  if (!movie) {
    return <h1 style={{ color: "white" }}>Oooops! Movie not found.</h1>;
  }

  return (
    <div className="detail-container">
      <div className="detail-card">

        <img src={movie.image} alt="" className="detail-image" />

        <div className="detail-content">
          <h1>{movie.title}</h1>
          <p>📅 {movie.year} | ⭐ {movie.rating}</p>
          <p>{movie.description}</p>
        </div>

      </div>
    </div>
  );
}

export default MovieDetail;