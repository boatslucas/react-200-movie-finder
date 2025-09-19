// eslint-disable-next-line no-unused-vars
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import {MovieProvider} from './context/MovieContext';
import Home from './components/Home';
import MovieDetails from  './components/MovieDetails';
import Intro from './components/Intro';


const App = () => {
  
  return (
  <MovieProvider>
    <Router>
  <Routes>
    {/*this is the intro page route*/}
    <Route path="/" element={<Intro />} />
      {/*this is the home page route*/}
    <Route path="/home" element={<Home />} />
      {/*this is the movie details page route*/}
<Route path="/movie/:id" element={<MovieDetails />} />
  </Routes>
</Router>

  </MovieProvider>
  );
};

export default App;
