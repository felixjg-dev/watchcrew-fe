import { apiClient, setAuthToken, clearAuthToken } from './client';
import { API_ENDPOINTS } from './config';
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  User,
  UpdatePreferencesRequest,
  Movie,
  MovieSearchParams,
  RatingRequest,
  Rating,
  ReviewRequest,
  Review,
  RecommendationRequest,
  Recommendation,
  MessageRequest,
  Message,
  MovieListRequest,
  MovieList,
} from './types';

// Authentication Service
export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    setAuthToken(response.token);
    return response;
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    );
    setAuthToken(response.token);
    return response;
  },

  logout() {
    clearAuthToken();
  },
};

// User Service
export const userService = {
  async getUserById(userId: string): Promise<User> {
    return apiClient.get<User>(API_ENDPOINTS.USERS.GET_BY_ID(userId));
  },

  async getUserByUsername(username: string): Promise<User> {
    return apiClient.get<User>(API_ENDPOINTS.USERS.GET_BY_USERNAME(username));
  },

  async updatePreferences(userId: string, preferences: UpdatePreferencesRequest): Promise<User> {
    return apiClient.put<User>(
      API_ENDPOINTS.USERS.UPDATE_PREFERENCES(userId),
      preferences
    );
  },

  async addFriend(userId: string, friendId: string): Promise<User> {
    return apiClient.post<User>(API_ENDPOINTS.USERS.ADD_FRIEND(userId, friendId));
  },

  async getFriends(userId: string): Promise<User[]> {
    return apiClient.get<User[]>(API_ENDPOINTS.USERS.GET_FRIENDS(userId));
  },

  async addMovieToList(userId: string, movieId: string): Promise<User> {
    return apiClient.post<User>(API_ENDPOINTS.USERS.ADD_MOVIE(userId, movieId));
  },
};

// Movie Service
export const movieService = {
  async getMovieById(movieId: string): Promise<Movie> {
    return apiClient.get<Movie>(API_ENDPOINTS.MOVIES.GET_BY_ID(movieId));
  },

  async getLatestMovies(genres?: string): Promise<Movie[]> {
    const params = genres ? { genres } : undefined;
    return apiClient.get<Movie[]>(API_ENDPOINTS.MOVIES.GET_LATEST, params);
  },

  async getRecommendations(userId: string): Promise<Movie[]> {
    return apiClient.get<Movie[]>(API_ENDPOINTS.MOVIES.GET_RECOMMENDATIONS(userId));
  },

  async getSimilarMovies(movieId: string): Promise<Movie[]> {
    return apiClient.get<Movie[]>(API_ENDPOINTS.MOVIES.GET_SIMILAR(movieId));
  },

  async searchMovies(params: MovieSearchParams): Promise<Movie[]> {
    return apiClient.get<Movie[]>(API_ENDPOINTS.MOVIES.SEARCH, params as Record<string, string | number | boolean>);
  },
};

// Rating Service
export const ratingService = {
  async rateMovie(userId: string, rating: RatingRequest): Promise<Rating> {
    return apiClient.post<Rating>(API_ENDPOINTS.RATINGS.CREATE, rating, { userId });
  },

  async updateRating(ratingId: string, userId: string, rating: RatingRequest): Promise<Rating> {
    return apiClient.put<Rating>(API_ENDPOINTS.RATINGS.UPDATE(ratingId), rating, { userId });
  },

  async deleteRating(ratingId: string, userId: string): Promise<void> {
    return apiClient.delete<void>(API_ENDPOINTS.RATINGS.DELETE(ratingId), { userId });
  },

  async getMovieRatings(movieId: string): Promise<Rating[]> {
    return apiClient.get<Rating[]>(API_ENDPOINTS.RATINGS.GET_BY_MOVIE(movieId));
  },

  async getUserRatings(userId: string): Promise<Rating[]> {
    return apiClient.get<Rating[]>(API_ENDPOINTS.RATINGS.GET_BY_USER(userId));
  },

  async getAverageRating(movieId: string): Promise<number> {
    return apiClient.get<number>(API_ENDPOINTS.RATINGS.GET_AVERAGE(movieId));
  },
};

// Review Service
export const reviewService = {
  async createReview(userId: string, username: string, review: ReviewRequest): Promise<Review> {
    return apiClient.post<Review>(API_ENDPOINTS.REVIEWS.CREATE, review, { userId, username });
  },

  async updateReview(reviewId: string, userId: string, review: ReviewRequest): Promise<Review> {
    return apiClient.put<Review>(API_ENDPOINTS.REVIEWS.UPDATE(reviewId), review, { userId });
  },

  async deleteReview(reviewId: string, userId: string): Promise<void> {
    return apiClient.delete<void>(API_ENDPOINTS.REVIEWS.DELETE(reviewId), { userId });
  },

  async getMovieReviews(movieId: string): Promise<Review[]> {
    return apiClient.get<Review[]>(API_ENDPOINTS.REVIEWS.GET_BY_MOVIE(movieId));
  },
};

// Recommendation Service
export const recommendationService = {
  async recommendMovie(
    fromUserId: string,
    fromUsername: string,
    recommendation: RecommendationRequest
  ): Promise<Recommendation> {
    return apiClient.post<Recommendation>(
      API_ENDPOINTS.RECOMMENDATIONS.CREATE,
      recommendation,
      { fromUserId, fromUsername }
    );
  },

  async getPendingRecommendations(userId: string): Promise<Recommendation[]> {
    return apiClient.get<Recommendation[]>(API_ENDPOINTS.RECOMMENDATIONS.GET_PENDING(userId));
  },

  async markAsViewed(recommendationId: string): Promise<Recommendation> {
    return apiClient.put<Recommendation>(API_ENDPOINTS.RECOMMENDATIONS.MARK_VIEWED(recommendationId));
  },
};

// Message Service
export const messageService = {
  async sendMessage(
    fromUserId: string,
    fromUsername: string,
    message: MessageRequest
  ): Promise<Message> {
    return apiClient.post<Message>(
      API_ENDPOINTS.MESSAGES.SEND,
      message,
      { fromUserId, fromUsername }
    );
  },

  async getConversation(userId1: string, userId2: string): Promise<Message[]> {
    return apiClient.get<Message[]>(API_ENDPOINTS.MESSAGES.GET_CONVERSATION, { userId1, userId2 });
  },

  async getUnreadMessages(userId: string): Promise<Message[]> {
    return apiClient.get<Message[]>(API_ENDPOINTS.MESSAGES.GET_UNREAD(userId));
  },

  async markAsRead(messageId: string): Promise<Message> {
    return apiClient.put<Message>(API_ENDPOINTS.MESSAGES.MARK_READ(messageId));
  },

  async deleteMessage(messageId: string, userId: string): Promise<void> {
    return apiClient.delete<void>(API_ENDPOINTS.MESSAGES.DELETE(messageId), { userId });
  },
};

// Movie List Service
export const movieListService = {
  async createList(userId: string, list: MovieListRequest): Promise<MovieList> {
    return apiClient.post<MovieList>(API_ENDPOINTS.MOVIE_LISTS.CREATE, list, { userId });
  },

  async getUserLists(userId: string): Promise<MovieList[]> {
    return apiClient.get<MovieList[]>(API_ENDPOINTS.MOVIE_LISTS.GET_USER_LISTS(userId));
  },

  async addMovieToList(listId: string, movieId: string, userId: string): Promise<MovieList> {
    return apiClient.post<MovieList>(
      API_ENDPOINTS.MOVIE_LISTS.ADD_MOVIE(listId, movieId),
      undefined,
      { userId }
    );
  },

  async deleteList(listId: string, userId: string): Promise<void> {
    return apiClient.delete<void>(API_ENDPOINTS.MOVIE_LISTS.DELETE(listId), { userId });
  },
};
