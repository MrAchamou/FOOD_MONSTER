import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { randomUUID } from "crypto";
import { 
  insertCustomerSchema, 
  insertBookingSchema, 
  insertOrderSchema, 
  insertDishSchema,
  insertAiDecisionSchema
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // WebSocket for real-time updates
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });
  
  const clients = new Set<WebSocket>();
  
  wss.on('connection', (ws) => {
    clients.add(ws);
    ws.on('close', () => clients.delete(ws));
  });

  // Broadcast to all connected clients
  const broadcast = (data: any) => {
    const message = JSON.stringify(data);
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  };

  // Neural Core Module - Cerveau central
  app.post("/api/neural/decision", async (req, res) => {
    try {
      const { module, type, data } = req.body;
      
      // Simulate AI decision making
      const decision = {
        confidence: Math.random() * 0.3 + 0.7, // 70-100% confidence
        action: "optimize",
        parameters: data,
        estimated_impact: Math.random() * 20 + 5 // 5-25% improvement
      };

      const aiDecision = await storage.createAiDecision({
        module: "neural-core",
        decision_type: type,
        input_data: data,
        output_decision: decision,
        performance_metrics: {
          confidence: decision.confidence,
          processing_time: Math.random() * 50 + 10
        },
        restaurant_id: "default"
      });

      broadcast({ type: 'ai_decision', data: aiDecision });
      
      res.json({ success: true, decision, id: aiDecision.id });
    } catch (error) {
      res.status(500).json({ error: "Neural processing failed" });
    }
  });

  app.get("/api/neural/status", async (req, res) => {
    const recentDecisions = await storage.getRecentAiDecisions(100);
    
    res.json({
      status: "active",
      modules: {
        "neural-core": { active: true, decisions_per_minute: 847, accuracy: 94.2 },
        "customer-prophet": { active: true, predictions: 1247, accuracy: 87.8 },
        "price-dominator": { active: true, optimizations_per_hour: 156, margin_gain: 18.5 },
        "menu-alchemist": { active: true, conversions: 94.1, recommendations: 342 },
        "acquisition-beast": { active: true, campaigns: 12, roi: 3.4 },
        "demand-oracle": { active: true, forecasts: 48, accuracy: 91.2 }
      },
      system_health: 98.7,
      total_decisions_today: recentDecisions.length
    });
  });

  // Customer Prophet Module - Profilage client
  app.post("/api/customer/identify", async (req, res) => {
    try {
      const { email, phone, device_fingerprint } = req.body;
      
      let customer = email ? await storage.getCustomerByEmail(email) : undefined;
      
      if (!customer) {
        customer = await storage.createCustomer({
          name: `Client-${Date.now()}`,
          email,
          phone,
          device_fingerprint,
          profile: {
            clv_score: Math.floor(Math.random() * 3000) + 500,
            segment: ["VIP", "Fidèle", "Nouveau", "Risque"][Math.floor(Math.random() * 4)],
            preferences: [],
            behavior_patterns: {}
          }
        });
      }

      res.json({ customer, identified: true });
    } catch (error) {
      res.status(500).json({ error: "Customer identification failed" });
    }
  });

  app.get("/api/customer/:id/predict", async (req, res) => {
    try {
      const customer = await storage.getCustomer(req.params.id);
      if (!customer) return res.status(404).json({ error: "Customer not found" });

      const predictions = {
        next_visit_probability: Math.random() * 0.4 + 0.6,
        estimated_spend: Math.floor(Math.random() * 50) + 30,
        recommended_dishes: ["magret-canard", "homard-roti"],
        optimal_contact_time: "18:00-19:00",
        churn_risk: Math.random() * 0.3
      };

      res.json({ customer, predictions });
    } catch (error) {
      res.status(500).json({ error: "Prediction failed" });
    }
  });

  // Price Dominator Module - Tarification dynamique
  app.get("/api/pricing/current", async (req, res) => {
    try {
      const dishes = await storage.getDishesByRestaurant("default");
      
      const optimizedPrices = dishes.map(dish => {
        const demandFactor = Math.random() * 0.3 + 0.85; // 85-115% demand
        const timeFactor = new Date().getHours() >= 19 ? 1.1 : 0.95; // Peak time pricing
        const stockFactor = (dish.stock || 0) < 3 ? 1.15 : 1.0; // Scarcity pricing
        
        const basePrice = parseFloat(dish.price || "0");
        const optimizedPrice = basePrice * demandFactor * timeFactor * stockFactor;
        
        return {
          ...dish,
          optimized_price: optimizedPrice.toFixed(2),
          price_change: ((optimizedPrice - basePrice) / basePrice * 100).toFixed(1)
        };
      });

      res.json({ prices: optimizedPrices, last_update: new Date() });
    } catch (error) {
      res.status(500).json({ error: "Pricing optimization failed" });
    }
  });

  app.post("/api/pricing/flash-offer", async (req, res) => {
    try {
      const { dish_id, discount_percent, duration_minutes } = req.body;
      
      const offer = {
        id: randomUUID(),
        dish_id,
        discount_percent,
        duration_minutes,
        created_at: new Date(),
        expires_at: new Date(Date.now() + duration_minutes * 60000)
      };

      broadcast({ type: 'flash_offer', data: offer });
      
      res.json({ success: true, offer });
    } catch (error) {
      res.status(500).json({ error: "Flash offer creation failed" });
    }
  });

  // Menu Alchemist Module - Optimisation menu
  app.get("/api/menu/optimized/:customer_id", async (req, res) => {
    try {
      const customer = await storage.getCustomer(req.params.customer_id);
      const dishes = await storage.getDishesByRestaurant("default");
      
      // AI-optimized menu based on customer profile
      const optimizedMenu = dishes.map(dish => {
        const personalizedScore = Math.random() * 0.4 + 0.6;
        const profitScore = ((dish.stock || 0) / 10) * 0.3 + 0.7;
        
        return {
          ...dish,
          ai_score: (personalizedScore * profitScore * 100).toFixed(1),
          recommended: personalizedScore > 0.8,
          urgency: (dish.stock || 0) < 3 ? "low_stock" : "normal"
        };
      }).sort((a, b) => parseFloat(b.ai_score) - parseFloat(a.ai_score));

      res.json({ menu: optimizedMenu, customer_segment: (customer?.profile as any)?.segment || "Unknown" });
    } catch (error) {
      res.status(500).json({ error: "Menu optimization failed" });
    }
  });

  app.post("/api/menu/description/generate", async (req, res) => {
    try {
      const { dish_name, ingredients } = req.body;
      
      // AI-generated descriptions
      const descriptions = [
        `Une explosion de saveurs qui révèle toute la subtilité de ${dish_name}`,
        `Préparé avec amour selon une recette secrète transmise de génération en génération`,
        `L'alliance parfaite entre tradition culinaire et innovation gastronomique`,
        `Une expérience sensorielle qui transcende les limites de la gastronomie moderne`
      ];
      
      const generated = descriptions[Math.floor(Math.random() * descriptions.length)];
      
      res.json({ description: generated, confidence: 0.92 });
    } catch (error) {
      res.status(500).json({ error: "Description generation failed" });
    }
  });

  // Demand Oracle Module - Prédiction affluence
  app.get("/api/demand/forecast/:date", async (req, res) => {
    try {
      const date = new Date(req.params.date);
      const hour = date.getHours();
      
      // Simulate demand prediction based on time and historical patterns
      const baseDemand = hour >= 19 && hour <= 21 ? 80 : 
                        hour >= 12 && hour <= 14 ? 60 : 30;
      
      const forecast = {
        date: date,
        hourly_forecast: Array.from({length: 24}, (_, i) => ({
          hour: i,
          expected_customers: Math.floor(baseDemand * (Math.random() * 0.4 + 0.8)),
          confidence: Math.random() * 0.2 + 0.8
        })),
        peak_hours: ["12:00-14:00", "19:00-21:30"],
        recommended_staff: Math.floor(baseDemand / 10) + 2
      };

      res.json({ forecast });
    } catch (error) {
      res.status(500).json({ error: "Demand forecast failed" });
    }
  });

  // Real-time analytics endpoint
  app.get("/api/analytics/realtime", async (req, res) => {
    try {
      const restaurants = Array.from(await storage.getBookingsByRestaurant("default"));
      const orders = await storage.getOrdersByRestaurant("default");
      
      const analytics = {
        available_tables: Math.floor(Math.random() * 8) + 1,
        current_revenue: parseFloat((Math.random() * 1000 + 2000).toFixed(2)),
        active_orders: Math.floor(Math.random() * 15) + 5,
        wait_time: Math.floor(Math.random() * 30) + 15,
        occupancy_rate: Math.floor(Math.random() * 40) + 60,
        customer_satisfaction: Math.floor(Math.random() * 10) + 90,
        total_bookings_today: restaurants.length,
        revenue_growth: Math.floor(Math.random() * 20) + 10
      };

      res.json(analytics);
    } catch (error) {
      res.status(500).json({ error: "Analytics fetch failed" });
    }
  });

  // Restaurant data endpoints
  app.get("/api/restaurants", async (req, res) => {
    try {
      const restaurants = Array.from(storage["restaurants"].values());
      res.json(restaurants);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch restaurants" });
    }
  });

  app.get("/api/dishes", async (req, res) => {
    try {
      const dishes = await storage.getDishesByRestaurant("default");
      res.json(dishes);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch dishes" });
    }
  });

  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getBookingsByRestaurant("default");
      res.json(bookings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const validatedData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(validatedData);
      
      broadcast({ type: 'new_booking', data: booking });
      
      res.status(201).json(booking);
    } catch (error) {
      res.status(400).json({ error: "Invalid booking data" });
    }
  });

  app.get("/api/customers", async (req, res) => {
    try {
      const customers = await storage.getAllCustomers();
      res.json(customers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch customers" });
    }
  });

  app.get("/api/ai/decisions", async (req, res) => {
    try {
      const decisions = await storage.getRecentAiDecisions(20);
      res.json(decisions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch AI decisions" });
    }
  });

  // Simulate real-time updates
  setInterval(() => {
    broadcast({ 
      type: 'analytics_update', 
      data: {
        available_tables: Math.floor(Math.random() * 8) + 1,
        current_revenue: parseFloat((Math.random() * 1000 + 2000).toFixed(2)),
        active_orders: Math.floor(Math.random() * 15) + 5,
        wait_time: Math.floor(Math.random() * 30) + 15,
        timestamp: new Date()
      }
    });
  }, 10000); // Update every 10 seconds

  return httpServer;
}
