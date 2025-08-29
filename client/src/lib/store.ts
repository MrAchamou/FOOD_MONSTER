import { create } from 'zustand';
import type { Customer, Dish, Booking, AiDecision } from '@shared/schema';

interface RealTimeData {
  available_tables: number;
  current_revenue: number;
  active_orders: number;
  wait_time: number;
  occupancy_rate?: number;
  customer_satisfaction?: number;
}

interface Store {
  // Real-time data
  realTimeData: RealTimeData;
  setRealTimeData: (data: Partial<RealTimeData>) => void;
  
  // Current user
  currentCustomer: Customer | null;
  setCurrentCustomer: (customer: Customer | null) => void;
  
  // Dishes
  dishes: Dish[];
  setDishes: (dishes: Dish[]) => void;
  
  // Bookings
  bookings: Booking[];
  setBookings: (bookings: Booking[]) => void;
  
  // AI Decisions
  aiDecisions: AiDecision[];
  setAiDecisions: (decisions: AiDecision[]) => void;
  addAiDecision: (decision: AiDecision) => void;
  
  // WebSocket
  ws: WebSocket | null;
  isConnected: boolean;
  initializeWebSocket: () => void;
  
  // Favorites
  favorites: string[];
  toggleFavorite: (dishId: string) => void;
}

export const useStore = create<Store>((set, get) => ({
  // Initial state
  realTimeData: {
    available_tables: 3,
    current_revenue: 2847.50,
    active_orders: 12,
    wait_time: 25,
  },
  
  currentCustomer: {
    id: "demo-customer",
    name: "Alexandre",
    email: "alexandre@neural-gastronomy.com",
    phone: "+33123456789",
    device_fingerprint: "demo-fingerprint",
    profile: {
      clv_score: 2450,
      segment: "VIP",
      preferences: ["canard", "homard", "desserts"],
      behavior_patterns: {
        frequency: "weekly",
        average_spend: 85,
        favorite_time: "20:00"
      }
    },
    history: [],
    created_at: new Date(),
  },
  
  dishes: [],
  bookings: [],
  aiDecisions: [],
  favorites: [],
  ws: null,
  isConnected: false,

  // Actions
  setRealTimeData: (data) => 
    set((state) => ({
      realTimeData: { ...state.realTimeData, ...data }
    })),

  setCurrentCustomer: (customer) => 
    set({ currentCustomer: customer }),

  setDishes: (dishes) => 
    set({ dishes }),

  setBookings: (bookings) => 
    set({ bookings }),

  setAiDecisions: (decisions) => 
    set({ aiDecisions: decisions }),

  addAiDecision: (decision) => 
    set((state) => ({
      aiDecisions: [decision, ...state.aiDecisions].slice(0, 50)
    })),

  toggleFavorite: (dishId) =>
    set((state) => ({
      favorites: state.favorites.includes(dishId)
        ? state.favorites.filter(id => id !== dishId)
        : [...state.favorites, dishId]
    })),

  initializeWebSocket: () => {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    try {
      const ws = new WebSocket(wsUrl);
      
      ws.onopen = () => {
        console.log('WebSocket connected');
        set({ ws, isConnected: true });
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          
          switch (message.type) {
            case 'analytics_update':
              get().setRealTimeData(message.data);
              break;
            case 'ai_decision':
              get().addAiDecision(message.data);
              break;
            case 'new_booking':
              set((state) => ({
                bookings: [message.data, ...state.bookings]
              }));
              break;
          }
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      ws.onclose = () => {
        console.log('WebSocket disconnected');
        set({ ws: null, isConnected: false });
        
        // Reconnect after 5 seconds
        setTimeout(() => {
          get().initializeWebSocket();
        }, 5000);
      };

      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
      };

    } catch (error) {
      console.error('Failed to initialize WebSocket:', error);
    }
  },
}));
