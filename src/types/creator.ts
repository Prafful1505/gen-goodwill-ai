export interface Creator {
  id: string;
  username: string;
  profileImage: string;
  categories: string[];
  brandPartnerships: string[];
  brandCount: number;
  timestamp: string;
  location: {
    city: string;
    country: string;
    flag: string;
  };
  metrics: {
    followers: number;
    engagement: number;
    rating: number;
    performance: string;
  };
  bio: string;
  email: string;
  socialHandle: string;
}