// Authentication Types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  preferredGenres?: string[];
}

export interface AuthResponse {
  token: string;
  userId: string;
  username: string;
  email: string;
}

// User Types
export interface User {
  id: string;
  username: string;
  email: string;
  preferredGenres: string[];
  friends: string[];
  movieList: string[];
  createdAt: string;
}

export interface UpdatePreferencesRequest {
  preferredGenres: string[];
}

// Movie Types
export interface Movie {
  id: string;
  title: string;
  overview: string;
  releaseDate: string;
  genres: string[];
  posterPath?: string;
  backdropPath?: string;
  voteAverage?: number;
  voteCount?: number;
}

export interface MovieSearchParams {
  query?: string;
  genres?: string;
  page?: number;
}

// Rating Types
export interface RatingRequest {
  movieId: string;
  score: number;
}

export interface Rating {
  id: string;
  userId: string;
  movieId: string;
  score: number;
  createdAt: string;
}

// Review Types
export interface ReviewRequest {
  movieId: string;
  content: string;
  rating: number;
}

export interface Review {
  id: string;
  userId: string;
  username: string;
  movieId: string;
  content: string;
  rating: number;
  createdAt: string;
}

// Recommendation Types
export interface RecommendationRequest {
  toUserId: string;
  movieId: string;
  message?: string;
}

export interface Recommendation {
  id: string;
  fromUserId: string;
  fromUsername: string;
  toUserId: string;
  movieId: string;
  message?: string;
  viewed: boolean;
  createdAt: string;
}

// Message Types
export interface MessageRequest {
  toUserId: string;
  content: string;
}

export interface Message {
  id: string;
  fromUserId: string;
  fromUsername: string;
  toUserId: string;
  content: string;
  read: boolean;
  sentAt: string;
}

// Movie List Types
export interface MovieListRequest {
  name: string;
  description?: string;
}

export interface MovieList {
  id: string;
  userId: string;
  name: string;
  description?: string;
  movieIds: string[];
  createdAt: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  status: number;
}
