//importing the necessary modules
// eslint-disable-next-line no-unused-vars
import React, {useState, useContext} from 'react';
import {MovieContext} from '../context/MovieContext';
import MoviePreview from './MoviePreview';
import PropTypes from 'prop-types';
import {motion} from 'framer-motion';

 // Get the API key from environment variables
const API_KEY = import.meta.env.VITE_OMDb_API_KEY;
const omdb_endpoint = `https://www.omdbapi.com/?apikey=${API_KEY}`;

const Home = () => {
   const [searchTerm, setSearchTerm] = useState('');
   const {state, dispatch} = useContext(MovieContext);

   const handleSearch = async (e) => {
        e.preventDefault();

        if(!searchTerm.trim()) return;

        dispatch({type: 'SEARCH_MOVIES_REQUEST'});

        try {
            const res = await fetch(`${omdb_endpoint}&s=${encodeURIComponent(searchTerm)}`);
            const data = await res.json();

            if(data && data.Search) {
                dispatch({type: 'SEARCH_MOVIES_SUCCESS', payload: data.Search});
            }else{
                dispatch({type: 'SEARCH_MOVIES_FAILURE', payload: 'Your movies was not found!'});
            }
        }catch (error) {
            dispatch({type: 'SEARCH_MOVIES_FAILURE', payload: error.message});

            }
        };
        return (
          
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/Casa.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="relative inset-0 bg-black/40 flex flex-col items-start text-left px-8">
        {/* Title */}
        <motion.h1
          initial={{ x: 200, y: 200, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="text-5xl md:text-7xl font-bold text-[#EEDC3E] drop-shadow-lg mt-16"
        >
          Movie Finder
        </motion.h1>

        {/* Subtitle */}
        <motion.h2
          initial={{ x: 200, y: 200, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 2, delay: 2.5 }}
          className="text-xl md:text-2xl text-[#F0A52B] mt-4 drop-shadow-lg"
        >
          Formerly Known As BlockbusterOnline
        </motion.h2>

        {/* Search Bar */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ x: 200, y: 200, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 2, delay: 5 }}
          className="mt-8 w-full max-w-lg"
        >
          <div className="flex">
            <input
              type="text"
              placeholder="Search Here!"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-3 rounded-l-lg shadow-xl border-2 border-yellow-400 bg-white text-lg font-semibold focus:outline-none focus:border-blue-500 focus:scale-105 transition"
            />
            <button
              type="submit"
              className="bg-[#F0A52B] text-white px-4 py-2 rounded-r-lg shadow-lg hover:bg-[#F0A52B-700]"
            >
              SEARCH
            </button>
          </div>
        </motion.form>

        {/* Loading & Errors */}
        {state.loading && <p className="text-white mt-4">Loading...</p>}
        {state.error && <p className="text-red-400 mt-4">{state.error}</p>}

        {/* Movie Results with animation */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {state.movies &&
            state.movies.map((movie, index) => (
              <motion.div
                key={movie.imdbID}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <MoviePreview movie={movie} />
              </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Home;