
export enum ViewState {
  WELCOME = 'WELCOME',
  AUTH_SELECTION = 'AUTH_SELECTION',
  LOGIN = 'LOGIN',
  REGISTER = 'REGISTER',
  VERIFY_OTP = 'VERIFY_OTP',
  DASHBOARD = 'DASHBOARD'
}

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  city: string;
  memberSince?: string;
  profilePicture?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean;
  mapItems?: MapItem[];
}

export interface MapItem {
  id: string;
  title: string;
  uri: string;
  rating?: number;
  userRatingCount?: number;
  address?: string;
  accessibilityFeatures?: string[];
}

export type CountryCityMap = {
  [key: string]: string[];
};

export enum AccessibilityCategory {
  HOTEL = 'Hotel',
  RESTAURANT = 'Restaurant',
  AIRPORT = 'Airport',
  MALL = 'Mall',
  CINEMA = 'Cinema',
  HOSPITAL = 'Hospital',
  RESTROOM = 'Restroom',
  METRO = 'Metro Station',
  SUPERMARKET = 'Supermarket'
}