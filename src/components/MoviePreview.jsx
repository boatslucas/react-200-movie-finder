// you can get rid of this because you are using React 18 import React from "react";
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

//this is the key to making the movie populate!
const MoviePreview = ({ movie }) => (
  <div className="bg-white bg-opacity-90 rounded-xl shadow-2xl p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300 border-2 border-yellow-300">
    <Link to={`/movie/${movie.imdbID}`} className="w-full flex flex-col items-center">
      <h3 className="text-xl font-bold text-blue-700 mb-2 text-center">{movie.Title}</h3>
      {movie.Poster && movie.Poster !== 'N/A' && (
        <img
          src={movie.Poster}
          alt={movie.Title}
          width="150"
          className="rounded-lg shadow-lg mb-2"
        />
      )}
    </Link>
    <p className="text-md text-gray-700 font-semibold">{movie.Year}</p>
  </div>
);

MoviePreview.propTypes = {
  movie: PropTypes.shape({
    Title: PropTypes.string.isRequired,
    Year: PropTypes.string.isRequired,
    Poster: PropTypes.string.isRequired,
    imdbID: PropTypes.string.isRequired,
  }).isRequired,
};

export default MoviePreview;
