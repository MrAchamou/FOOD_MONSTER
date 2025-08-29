import { useQuery } from "@tanstack/react-query";
import { useStore } from "@/lib/store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Particles from "@/components/particles";
import { Link } from "wouter";
import { Brain, Users, TrendingUp } from "lucide-react";

export default function HomePage() {
  const realTimeData = useStore(state => state.realTimeData);

  const { data: neuralStatus } = useQuery({
    queryKey: ['/api/neural/status'],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative h-[70vh] rounded-3xl overflow-hidden mx-4 mb-16">
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/90 z-10" />
        
        <Particles className="z-5" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text animate-pulse">
            L'Expérience Sensorielle Ultime
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl text-muted-foreground mb-10">
            Où la gastronomie rencontre la technologie pour créer des souvenirs impérissables
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking">
              <Button 
                size="lg" 
                className="px-8 py-4 bg-gradient-to-r from-primary to-yellow-600 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-primary/25"
                data-testid="button-booking-redirect"
              >
                Réserver une Table
              </Button>
            </Link>
            <Link href="/menu">
              <Button 
                variant="outline"
                size="lg" 
                className="px-8 py-4 bg-gradient-to-r from-muted to-card rounded-full font-bold text-lg border border-border hover:scale-105 transition-transform duration-300"
                data-testid="button-menu-redirect"
              >
                Découvrir le Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Real-time Stats Dashboard */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mx-4 mb-16">
        <Card className="stat-card p-6 shadow-xl card-hover bg-gradient-to-br from-green-500 to-emerald-600">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white">Tables Disponibles</h3>
            <div className="text-2xl opacity-80">🪑</div>
          </div>
          <div className="flex items-end text-white">
            <span className="text-4xl font-bold" data-testid="text-available-tables">
              {realTimeData.available_tables}
            </span>
            <span className="ml-2 text-xl opacity-80">tables</span>
          </div>
        </Card>
        
        <Card className="stat-card p-6 shadow-xl card-hover bg-gradient-to-br from-primary to-yellow-600">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-primary-foreground">Revenu du Jour</h3>
            <div className="text-2xl opacity-80">💰</div>
          </div>
          <div className="flex items-end text-primary-foreground">
            <span className="text-4xl font-bold" data-testid="text-current-revenue">
              {realTimeData.current_revenue.toFixed(2)}
            </span>
            <span className="ml-2 text-xl opacity-80">€</span>
          </div>
        </Card>
        
        <Card className="stat-card p-6 shadow-xl card-hover bg-gradient-to-br from-blue-500 to-indigo-600">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white">Commandes Actives</h3>
            <div className="text-2xl opacity-80">🍽️</div>
          </div>
          <div className="flex items-end text-white">
            <span className="text-4xl font-bold" data-testid="text-active-orders">
              {realTimeData.active_orders}
            </span>
            <span className="ml-2 text-xl opacity-80">commandes</span>
          </div>
        </Card>
        
        <Card className="stat-card p-6 shadow-xl card-hover bg-gradient-to-br from-secondary to-red-600">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-white">Temps d'Attente</h3>
            <div className="text-2xl opacity-80">⏱️</div>
          </div>
          <div className="flex items-end text-white">
            <span className="text-4xl font-bold" data-testid="text-wait-time">
              {realTimeData.wait_time}
            </span>
            <span className="ml-2 text-xl opacity-80">minutes</span>
          </div>
        </Card>
      </section>

      {/* AI Modules Overview */}
      <section className="mx-4 mb-16">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Modules IA Avancés</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card className="bg-card p-6 border border-border card-hover">
            <div className="w-12 h-12 bg-gradient-to-r from-primary to-yellow-600 rounded-xl flex items-center justify-center mb-4">
              <Brain className="text-xl text-primary-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-3">Neural Core</h3>
            <p className="text-muted-foreground mb-4">
              Cerveau central orchestrant tous les modules d'IA avec prise de décision autonome
            </p>
            <div className="text-sm text-primary flex items-center">
              Status: <span className="text-green-400 ml-2">● Actif</span>
            </div>
          </Card>
          
          <Card className="bg-card p-6 border border-border card-hover">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
              <Users className="text-xl text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Customer Prophet</h3>
            <p className="text-muted-foreground mb-4">
              Profilage et prédiction comportementale clients avec 85%+ de précision
            </p>
            <div className="text-sm text-primary flex items-center">
              Prédictions: <span className="text-blue-400 ml-2">● En cours</span>
            </div>
          </Card>
          
          <Card className="bg-card p-6 border border-border card-hover">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="text-xl text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3">Price Dominator</h3>
            <p className="text-muted-foreground mb-4">
              Tarification dynamique et yield management avec mise à jour temps réel
            </p>
            <div className="text-sm text-primary flex items-center">
              Optimisation: <span className="text-green-400 ml-2">● +15% marge</span>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}
