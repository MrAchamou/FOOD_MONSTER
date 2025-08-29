import { 
  type User, type InsertUser, 
  type Restaurant, type InsertRestaurant,
  type Customer, type InsertCustomer,
  type Dish, type InsertDish,
  type Booking, type InsertBooking,
  type Order, type InsertOrder,
  type AiDecision, type InsertAiDecision
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Restaurants
  getRestaurant(id: string): Promise<Restaurant | undefined>;
  createRestaurant(restaurant: InsertRestaurant): Promise<Restaurant>;
  updateRestaurantMetrics(id: string, metrics: any): Promise<Restaurant | undefined>;

  // Customers
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  updateCustomerProfile(id: string, profile: any): Promise<Customer | undefined>;
  getAllCustomers(): Promise<Customer[]>;

  // Dishes
  getDish(id: string): Promise<Dish | undefined>;
  getDishesByRestaurant(restaurantId: string): Promise<Dish[]>;
  createDish(dish: InsertDish): Promise<Dish>;
  updateDishStock(id: string, stock: number): Promise<Dish | undefined>;
  updateDishPrice(id: string, price: string): Promise<Dish | undefined>;

  // Bookings
  getBooking(id: string): Promise<Booking | undefined>;
  getBookingsByCustomer(customerId: string): Promise<Booking[]>;
  getBookingsByRestaurant(restaurantId: string): Promise<Booking[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;

  // Orders
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  getOrdersByRestaurant(restaurantId: string): Promise<Order[]>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;

  // AI Decisions
  getAiDecision(id: string): Promise<AiDecision | undefined>;
  getAiDecisionsByModule(module: string): Promise<AiDecision[]>;
  createAiDecision(decision: InsertAiDecision): Promise<AiDecision>;
  getRecentAiDecisions(limit?: number): Promise<AiDecision[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private restaurants: Map<string, Restaurant>;
  private customers: Map<string, Customer>;
  private dishes: Map<string, Dish>;
  private bookings: Map<string, Booking>;
  private orders: Map<string, Order>;
  private aiDecisions: Map<string, AiDecision>;

  constructor() {
    this.users = new Map();
    this.restaurants = new Map();
    this.customers = new Map();
    this.dishes = new Map();
    this.bookings = new Map();
    this.orders = new Map();
    this.aiDecisions = new Map();

    // Initialize with demo data
    this.initializeDemoData();
  }

  private async initializeDemoData() {
    // Create default restaurant
    const restaurant = await this.createRestaurant({
      name: "Neural Gastronomy",
      settings: {
        modules_actifs: ["neural-core", "customer-prophet", "price-dominator", "menu-alchemist"],
        seuils_ia: {
          price_change_threshold: 0.15,
          demand_prediction_confidence: 0.85
        }
      },
      metrics: {
        ca_mensuel: 125000,
        taux_occupation: 0.78,
        marge_moyenne: 0.32
      }
    });

    // Create demo dishes
    await this.createDish({
      restaurant_id: restaurant.id,
      name: "Magret de Canard Sauvage",
      description: "Accompagné de purée de panais et sauce aux fruits rouges",
      price: "28.50",
      category: "Plats",
      image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3",
      stock: 5,
      is_available: true,
      ai_tags: ["populaire", "rentable", "signature"]
    });

    await this.createDish({
      restaurant_id: restaurant.id,
      name: "Homard Bleu Rôti",
      description: "Beurre de citron vert et émulsion de coriandre",
      price: "42.00",
      category: "Plats",
      image_url: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?ixlib=rb-4.0.3",
      stock: 2,
      is_available: true,
      ai_tags: ["premium", "marge-elevee"]
    });

    await this.createDish({
      restaurant_id: restaurant.id,
      name: "Trio de Crèmes Brûlées",
      description: "Vanille de Madagascar, café et thé matcha",
      price: "14.00",
      category: "Desserts",
      image_url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3",
      stock: 12,
      is_available: true,
      ai_tags: ["dessert", "populaire"]
    });

    // Create demo customer
    const customer = await this.createCustomer({
      name: "Alexandre",
      email: "alexandre@neural-gastronomy.com",
      phone: "+33123456789",
      profile: {
        clv_score: 2450,
        segment: "VIP",
        preferences: ["canard", "homard", "desserts"],
        behavior_patterns: {
          frequency: "weekly",
          average_spend: 85,
          favorite_time: "20:00"
        }
      }
    });

    // Create demo booking
    await this.createBooking({
      customer_id: customer.id,
      restaurant_id: restaurant.id,
      date: new Date("2023-11-15T20:00:00"),
      guests: 4,
      table_number: 7,
      status: "confirmed",
      special_requests: "Vue sur jardin si possible"
    });
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Restaurants
  async getRestaurant(id: string): Promise<Restaurant | undefined> {
    return this.restaurants.get(id);
  }

  async createRestaurant(insertRestaurant: InsertRestaurant): Promise<Restaurant> {
    const id = randomUUID();
    const restaurant: Restaurant = { 
      ...insertRestaurant, 
      id,
      settings: insertRestaurant.settings || {},
      metrics: insertRestaurant.metrics || {},
      created_at: new Date()
    };
    this.restaurants.set(id, restaurant);
    return restaurant;
  }

  async updateRestaurantMetrics(id: string, metrics: any): Promise<Restaurant | undefined> {
    const restaurant = this.restaurants.get(id);
    if (restaurant) {
      restaurant.metrics = { ...(restaurant.metrics as any), ...metrics };
      this.restaurants.set(id, restaurant);
    }
    return restaurant;
  }

  // Customers
  async getCustomer(id: string): Promise<Customer | undefined> {
    return this.customers.get(id);
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    return Array.from(this.customers.values()).find(customer => customer.email === email);
  }

  async createCustomer(insertCustomer: InsertCustomer): Promise<Customer> {
    const id = randomUUID();
    const customer: Customer = { 
      ...insertCustomer, 
      id,
      history: [],
      created_at: new Date()
    };
    this.customers.set(id, customer);
    return customer;
  }

  async updateCustomerProfile(id: string, profile: any): Promise<Customer | undefined> {
    const customer = this.customers.get(id);
    if (customer) {
      customer.profile = { ...(customer.profile as any), ...profile };
      this.customers.set(id, customer);
    }
    return customer;
  }

  async getAllCustomers(): Promise<Customer[]> {
    return Array.from(this.customers.values());
  }

  // Dishes
  async getDish(id: string): Promise<Dish | undefined> {
    return this.dishes.get(id);
  }

  async getDishesByRestaurant(restaurantId: string): Promise<Dish[]> {
    return Array.from(this.dishes.values()).filter(dish => dish.restaurant_id === restaurantId);
  }

  async createDish(insertDish: InsertDish): Promise<Dish> {
    const id = randomUUID();
    const dish: Dish = { 
      ...insertDish, 
      id,
      description: insertDish.description || null,
      image_url: insertDish.image_url || null,
      stock: insertDish.stock || null,
      is_available: insertDish.is_available || null,
      ai_tags: insertDish.ai_tags || [],
      created_at: new Date()
    };
    this.dishes.set(id, dish);
    return dish;
  }

  async updateDishStock(id: string, stock: number): Promise<Dish | undefined> {
    const dish = this.dishes.get(id);
    if (dish) {
      dish.stock = stock;
      this.dishes.set(id, dish);
    }
    return dish;
  }

  async updateDishPrice(id: string, price: string): Promise<Dish | undefined> {
    const dish = this.dishes.get(id);
    if (dish) {
      dish.price = price;
      this.dishes.set(id, dish);
    }
    return dish;
  }

  // Bookings
  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingsByCustomer(customerId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(booking => booking.customer_id === customerId);
  }

  async getBookingsByRestaurant(restaurantId: string): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(booking => booking.restaurant_id === restaurantId);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking, 
      id,
      table_number: insertBooking.table_number || null,
      special_requests: insertBooking.special_requests || null,
      status: "pending",
      ai_score: "85.5",
      created_at: new Date()
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.status = status;
      this.bookings.set(id, booking);
    }
    return booking;
  }

  // Orders
  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => order.customer_id === customerId);
  }

  async getOrdersByRestaurant(restaurantId: string): Promise<Order[]> {
    return Array.from(this.orders.values()).filter(order => order.restaurant_id === restaurantId);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      status: "pending",
      ai_recommendations: [],
      created_at: new Date()
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      order.status = status;
      this.orders.set(id, order);
    }
    return order;
  }

  // AI Decisions
  async getAiDecision(id: string): Promise<AiDecision | undefined> {
    return this.aiDecisions.get(id);
  }

  async getAiDecisionsByModule(module: string): Promise<AiDecision[]> {
    return Array.from(this.aiDecisions.values()).filter(decision => decision.module === module);
  }

  async createAiDecision(insertDecision: InsertAiDecision): Promise<AiDecision> {
    const id = randomUUID();
    const decision: AiDecision = { 
      ...insertDecision, 
      id,
      performance_metrics: insertDecision.performance_metrics || {},
      created_at: new Date()
    };
    this.aiDecisions.set(id, decision);
    return decision;
  }

  async getRecentAiDecisions(limit: number = 10): Promise<AiDecision[]> {
    return Array.from(this.aiDecisions.values())
      .sort((a, b) => b.created_at!.getTime() - a.created_at!.getTime())
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
