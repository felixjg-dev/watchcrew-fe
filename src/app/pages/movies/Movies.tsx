import React from "react";
import Title from 'ui/components/title/Title'
import './movies.scss'

interface Friend {
  id: number
  name: string
  avatar: string
  friends: Friend[]
  movies: Movie[]
}

interface Movie {
  id: number
  title: string
  poster: string
  year: string
  rating: number
  recommendedBy?: Friend[]
  review: string
}

const Movies = () => {
  const [movies, setMovies] = React.useState([]);

  React.useEffect(() => {
    fetch('https://api.tvmaze.com/search/shows?q=movie')
      .then(res => res.json())
      .then(data => {
        console.log(data);
        
      const formattedMovies = data.slice(0, 20).map((item: any) => ({
        id: item.show.id,
        title: item.show.name,
        poster: item.show.image?.medium || 'https://via.placeholder.com/210x295?text=No+Image',
        year: item.show.premiered?.split('-')[0] || 'N/A',
        rating: Math.ceil((item.score?.toFixed(3) * 10) * 4) / 4 || 'N/A'
      }));
      setMovies(formattedMovies);
      })
      .catch(err => console.error('Error fetching movies:', err));
  }, []);
  return (
    <div className="movies-page">
      <Title title="Movies" />
      <div className="movies-grid">
        {movies.map((movie: Movie) => (
          <div key={movie.id} className="movie-card">
            <img 
              src={movie.poster} 
              alt={movie.title}
              className="movie-poster"
            />
            <div className="movie-info">
              <h2 className="movie-title">{movie.title}</h2>
              <p className="movie-year">{movie.year}</p>
              <p className="movie-rating">{movie.rating}/10</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Movies