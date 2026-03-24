export interface Venue {
  id: string;
  name: string;
  type: 'Bar' | 'Bistro' | 'Lounge';
  location: string;
}

export interface DailyMetric {
  date: string;
  revenue: number;
  covers: number;
  laborHours: number;
  laborCost: number;
  avgSpend: number;
}

export interface Review {
  id: string;
  venueId: string;
  author: string;
  rating: number;
  comment: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  date: string;
  source: 'Google' | 'Yelp' | 'TripAdvisor';
}

export interface Alert {
  id: string;
  venueId: string;
  type: 'labor' | 'revenue' | 'booking' | 'review';
  priority: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalCovers: number;
  avgSpend: number;
  laborCostPercentage: number;
  revenueTrend: number; // percentage
  coversTrend: number; // percentage
}
