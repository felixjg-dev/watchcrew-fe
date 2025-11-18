// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
export const WS_BASE_URL = import.meta.env.VITE_WS_BASE_URL || 'http://localhost:8080/ws';

// API endpoints
export const API_ENDPOINTS = {
  // Authentication
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
  },
  
  // Users
  USERS: {
    GET_BY_ID: (userId: string) => `/api/users/${userId}`,
    GET_BY_USERNAME: (username: string) => `/api/users/username/${username}`,
    UPDATE_PREFERENCES: (userId: string) => `/api/users/${userId}/preferences`,
    ADD_FRIEND: (userId: string, friendId: string) => `/api/users/${userId}/friends/${friendId}`,
    GET_FRIENDS: (userId: string) => `/api/users/${userId}/friends`,
    ADD_MOVIE: (userId: string, movieId: string) => `/api/users/${userId}/movies/${movieId}`,
  },
  
  // Movies
  MOVIES: {
    GET_BY_ID: (movieId: string) => `/api/movies/${movieId}`,
    GET_LATEST: '/api/movies/latest',
    GET_RECOMMENDATIONS: (userId: string) => `/api/movies/user/${userId}/recommendations`,
    GET_SIMILAR: (movieId: string) => `/api/movies/${movieId}/similar`,
    SEARCH: '/api/movies/search',
  },
  
  // Ratings
  RATINGS: {
    CREATE: '/api/ratings',
    GET_BY_MOVIE: (movieId: string) => `/api/ratings/movie/${movieId}`,
    GET_BY_USER: (userId: string) => `/api/ratings/user/${userId}`,
    GET_AVERAGE: (movieId: string) => `/api/ratings/movie/${movieId}/average`,
    UPDATE: (ratingId: string) => `/api/ratings/${ratingId}`,
    DELETE: (ratingId: string) => `/api/ratings/${ratingId}`,
  },
  
  // Reviews
  REVIEWS: {
    CREATE: '/api/reviews',
    GET_BY_MOVIE: (movieId: string) => `/api/reviews/movie/${movieId}`,
    UPDATE: (reviewId: string) => `/api/reviews/${reviewId}`,
    DELETE: (reviewId: string) => `/api/reviews/${reviewId}`,
  },
  
  // Recommendations
  RECOMMENDATIONS: {
    CREATE: '/api/recommendations',
    GET_PENDING: (userId: string) => `/api/recommendations/pending/${userId}`,
    MARK_VIEWED: (recommendationId: string) => `/api/recommendations/${recommendationId}/view`,
  },
  
  // Messages
  MESSAGES: {
    SEND: '/api/messages',
    GET_CONVERSATION: '/api/messages/conversation',
    GET_UNREAD: (userId: string) => `/api/messages/unread/${userId}`,
    MARK_READ: (messageId: string) => `/api/messages/${messageId}/read`,
    DELETE: (messageId: string) => `/api/messages/${messageId}`,
  },
  
  // Movie Lists
  MOVIE_LISTS: {
    CREATE: '/api/movie-lists',
    GET_USER_LISTS: (userId: string) => `/api/movie-lists/user/${userId}`,
    ADD_MOVIE: (listId: string, movieId: string) => `/api/movie-lists/${listId}/movies/${movieId}`,
    DELETE: (listId: string) => `/api/movie-lists/${listId}`,
  },
} as const;
