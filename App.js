import "./App.css";
import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import MovieDetail from "./MovieDetail";
import moviesData from "./Descript";


function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">
            <h1 className="section-title">MITTFLIX</h1>
            

            <input
              type="text"
              placeholder="Search movies..."
              className="search-bar"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            

            <div className="movie-grid">
         
              {moviesData
                .filter((movie) =>
                  movie.title
                    .toLowerCase()
                    .includes(searchTerm.toLowerCase())
                )
                
                .map((movie, index) => (
                  <div className="movie-card" key={index}>
                    <span className="badge">HD</span>
                    <Link to={`/movie/${movie.id}`}>
                  <img src={movie.image} alt={movie.title} />
                  </Link>

                    <p>{movie.title}</p>
                  </div>
                ))}
            </div>
          </div>
        }
      />

      <Route path="/movie/:id" element={<MovieDetail />} />
    </Routes>
  );
}

export default App;
