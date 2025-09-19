import { useReducer, createContext } from 'react';
import PropTypes from 'prop-types';



//define intial state here
const initialState = {
    movies: [],
    selectedMovie: null,
    loading: false,
    error: null,
}
//defining my reducer here
const movieReducer = (state, action) => {
    switch (action.type) {
        case 'SEARCH_MOVIES_REQUEST':
            return {
                ...state,
                loading: true,
                error: null
            }
        case 'SEARCH_MOVIES_SUCCESS':
            return {
                ...state,
                movies: action.payload,
                loading:false,
                error:null

            }
        case 'SEARCH_MOVIES_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        case 'FETCH_MOVIES_REQUEST':
            return {
                ...state,
                loading: true,
                error: null
        }
        case 'FETCH_MOVIES_SUCCESS':
            return {
                ...state,
                selectedMovie: action.payload,
                loading: false,
                error:null
        }
        case 'FETCH_MOVIES_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        case 'FETCH_MOVIE_REQUEST':
            return {
                ...state,
                loading: true,
                error: null,
                selectedMovie: null,
            };
        case 'FETCH_MOVIE_SUCCESS':
            return {
                ...state,
                selectedMovie: action.payload,
                loading: false,
                error: null,
            };
        case 'FETCH_MOVIE_FAILURE':
            return {
                ...state,
                loading: false,
                error: action.payload,
                selectedMovie: null,
            };
            default:
                return state;
        }

    }
    export const MovieContext = createContext();
    export const MovieProvider = ({ children }) => {
        const [state, dispatch] = useReducer(movieReducer, initialState)
        return (
            <MovieContext.Provider value={{ state, dispatch }}>
                {children}
            </MovieContext.Provider>
        )
    };
MovieProvider.propTypes = {
    children: PropTypes.node.isRequired,
};


