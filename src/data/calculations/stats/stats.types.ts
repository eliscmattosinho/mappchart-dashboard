export interface AudioMetrics {
  totalMinutesRead: number;
  totalMinutesRemaining: number;
  percentage: number;
  formattedTime: string;
  formattedTotalTime: string;
}

export interface DashboardStatsData {
  totalBooks: number;
  booksRead: number;
  pagesRead: number;
  audioStats: AudioMetrics;
  averageRating: number;
  totalReviews: number;
}