// eslint-disable-next-line no-unused-vars
import React, {useEffect, useContext} from 'react';
import {useParams} from 'react-router-dom';
import { MovieContext } from '../context/MovieContext';
// eslint-disable-next-line no-unused-vars
import { MovieProvider } from '../context/MovieContext';
import PropTypes from 'prop-types';

//this is where we get the API key from the .env
const API_KEY = import.meta.env.VITE_OMDb_API_KEY;
const omdb_endpoint = `https://www.omdbapi.com/?apikey=${API_KEY}`;
const MovieDetails = () => {
    const {id} = useParams();
    const {state, dispatch} = useContext(MovieContext);

    useEffect(() => {
        const fetchMovieDetails = async () =>{
            dispatch({type: 'FETCH_MOVIE_REQUEST'});
            try {
                const res = await fetch(`${omdb_endpoint}&i=${id}`);
                const data = await res.json();

                if(data && data.Response === 'True') {
                    dispatch({type: 'FETCH_MOVIE_SUCCESS', payload:data});
                }else{
                    dispatch({type: 'FETCH_MOVIE_FAILURE', payload: 'Your Movie is not in the database!'});
                }
                    }catch (error){
                        dispatch({type: 'FETCH_MOVIE_FAILURE', payload: error.message});
                    }
                };
                fetchMovieDetails();
            }, [id, dispatch]);
            if(state.loading) return <p>Loading...</p>
            if(state.error) return <p style={{ color: 'red'}}>{state.error}</p>
            if(!state.selectedMovie) return <p>No Movie Selected</p>;

            const movie = state.selectedMovie;

            return (
                <div className="relative min-h-screen overflow-hidden">
                    {/* Background video */}
                    <video
                        autoPlay
                        muted
                        playsInline
                        className="absolute top-0 left-0 w-full h-full object-cover z-0"
                    >
                        <source src="/Casa.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>

         {/* Overlay content */}
            <div className="relative z-10 inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-8 py-16 min-h-screen">
                <h1 className="text-4xl font-bold text-[#EEDC3E] drop-shadow-lg mb-4">{movie.Title}</h1>
                <p className="text-lg text-white mb-2"><strong>Year:</strong> {movie.Year}</p>
                <p className="text-lg text-white mb-2"><strong>Genre:</strong> {movie.Genre}</p>
                <p className="text-lg text-white mb-2"><strong>Director:</strong> {movie.Director}</p>
                <p className="text-lg text-white mb-2"><strong>Actors:</strong> {movie.Actors}</p>
                <p className="text-lg text-white mb-6"><strong>Plot:</strong> {movie.Plot}</p>
                {movie.Poster && movie.Poster !== 'N/A' && (
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="rounded-lg shadow-xl border-4 border-yellow-300 w-64"
                    />
                )}
            </div>
        </div>
    );
};



export default MovieDetails;


