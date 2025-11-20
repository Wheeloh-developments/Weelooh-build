import { AccessibilityCategory, CountryCityMap } from './types';

export const COUNTRY_DATA: CountryCityMap = {
  'USA': ['New York', 'Los Angeles', 'Chicago', 'San Francisco', 'Miami', 'Seattle', 'Boston', 'Austin'],
  'United Kingdom': ['London', 'Manchester', 'Birmingham', 'Edinburgh', 'Liverpool', 'Glasgow', 'Bristol'],
  'Canada': ['Toronto', 'Vancouver', 'Montreal', 'Ottawa', 'Calgary', 'Quebec City'],
  'Australia': ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide', 'Gold Coast'],
  'Germany': ['Berlin', 'Munich', 'Hamburg', 'Frankfurt', 'Cologne', 'Stuttgart'],
  'France': ['Paris', 'Lyon', 'Marseille', 'Bordeaux', 'Nice', 'Toulouse'],
  'Japan': ['Tokyo', 'Osaka', 'Kyoto', 'Yokohama', 'Sapporo', 'Fukuoka'],
  'UAE': ['Dubai', 'Abu Dhabi', 'Sharjah', 'Ajman'],
  'Egypt': ['Cairo', 'Alexandria', 'Giza', 'Luxor', 'Aswan', 'Sharm El-Sheikh'],
  'Italy': ['Rome', 'Milan', 'Florence', 'Venice', 'Naples', 'Turin'],
  'Spain': ['Madrid', 'Barcelona', 'Valencia', 'Seville', 'Bilbao'],
  'Brazil': ['Sao Paulo', 'Rio de Janeiro', 'Brasilia', 'Salvador'],
  'India': ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'],
  'China': ['Beijing', 'Shanghai', 'Shenzhen', 'Guangzhou', 'Chengdu'],
  'Mexico': ['Mexico City', 'Cancun', 'Guadalajara', 'Monterrey'],
  'South Korea': ['Seoul', 'Busan', 'Incheon', 'Daegu'],
  'Netherlands': ['Amsterdam', 'Rotterdam', 'The Hague', 'Utrecht'],
  'Switzerland': ['Zurich', 'Geneva', 'Basel', 'Bern'],
  'Sweden': ['Stockholm', 'Gothenburg', 'Malmo'],
  'Turkey': ['Istanbul', 'Ankara', 'Izmir', 'Antalya'],
  'Saudi Arabia': ['Riyadh', 'Jeddah', 'Mecca', 'Medina'],
  'Singapore': ['Singapore'],
  'Thailand': ['Bangkok', 'Phuket', 'Chiang Mai', 'Pattaya'],
  'Argentina': ['Buenos Aires', 'Cordoba', 'Rosario'],
  'South Africa': ['Cape Town', 'Johannesburg', 'Durban', 'Pretoria']
};

export const CATEGORIES = [
  { id: AccessibilityCategory.HOTEL, icon: '🏨', label: 'Hotels' },
  { id: AccessibilityCategory.RESTAURANT, icon: '🍽️', label: 'Dining' },
  { id: AccessibilityCategory.AIRPORT, icon: '✈️', label: 'Airports' },
  { id: AccessibilityCategory.MALL, icon: '🛍️', label: 'Malls' },
  { id: AccessibilityCategory.CINEMA, icon: '🎬', label: 'Cinema' },
  { id: AccessibilityCategory.HOSPITAL, icon: '🏥', label: 'Health' },
  { id: AccessibilityCategory.RESTROOM, icon: '🚻', label: 'Restrooms' },
  { id: AccessibilityCategory.METRO, icon: '🚇', label: 'Metro' },
  { id: AccessibilityCategory.SUPERMARKET, icon: '🛒', label: 'Markets' },
];