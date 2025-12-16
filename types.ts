export type ViewState = 'dashboard' | 'pooling' | 'renting' | 'delivery' | 'profile' | 'messages' | 'bills';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio?: string;
  rating: number;
  ratingCount: number; // To calculate average accurately
  verified: boolean;
  gender: 'male' | 'female' | 'other'; // Added for Women Only feature
  currentStreak: number;
  activityLog: string[];
}

export interface Ride {
  id: string;
  driver: User;
  origin: string;
  destination: string;
  date: string;
  time: string;
  seatsAvailable: number;
  costPerPerson: number;
  type: 'car' | 'bike';
  mode: 'offer' | 'request';
  womenOnly: boolean; // Feature: Women Only
  status: 'active' | 'completed'; // Feature: Lifecycle for Rating
  participants: string[]; // Feature: Track who joined for Rating
}

export interface RentalItem {
  id: string;
  owner: User;
  title: string;
  category: 'Academic' | 'Electronics' | 'Appliances' | 'Sports' | 'Misc';
  price: number;
  rateUnit: 'hour' | 'day' | 'week';
  image: string;
  status: 'available' | 'rented';
  mode: 'offer' | 'request';
}

export interface DeliveryTask {
  id: string;
  requester: User;
  title: string;
  description: string;
  pickup: string;
  dropoff: string;
  offerAmount: number;
  status: 'open' | 'assigned' | 'completed';
  deadline: string;
  mode: 'request' | 'offer';
}

export interface Bill {
  id: string;
  userId: string;
  title: string;
  description?: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending';
  type: 'ride' | 'rent' | 'delivery' | 'other';
  merchantName: string;
  paidAt?: string;
}

export interface Activity {
  id: string;
  type: 'pooling' | 'renting' | 'delivery';
  title: string;
  subtitle: string;
  timestamp: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
}

export interface Chat {
  id: string;
  participants: string[];
  otherUser?: User;
  lastMessage?: Message;
  contextType: 'pooling' | 'renting' | 'delivery';
  contextTitle: string;
}