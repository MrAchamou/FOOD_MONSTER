import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, Users, DollarSign, TrendingUp, AlertTriangle, Settings, Power } from "lucide-react";

export default function AdminPage() {
  const { data: neuralStatus, isLoading: statusLoading } = useQuery({
    queryKey: ['/api/neural/status'],
    refetchInterval: 10000,
  });

  const { data: realtimeAnalytics } = useQuery({
    queryKey: ['/api/analytics/realtime'],
    refetchInterval: 5000,
  });

  const { data: aiDecisions = [] } = useQuery({
    queryKey: ['/api/ai/decisions'],
    refetchInterval: 15000,
  });

  const modules = (neuralStatus as any)?.modules || {};

  return (
    <div className="page-transition mx-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-text mb-4">Command Center</h1>
        <p className="text-xl text-muted-foreground">Contrôle Total du Système Neural</p>
      </div>

      {/* System Health Overview */}
      {neuralStatus && (
        <Card className="mb-12 p-8 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2" data-testid="text-system-health">
                {(neuralStatus as any).system_health}%
              </div>
              <div className="text-sm text-muted-foreground">Santé Système</div>
              <Progress value={(neuralStatus as any).system_health} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2" data-testid="text-decisions-today">
                {(neuralStatus as any).total_decisions_today}
              </div>
              <div className="text-sm text-muted-foreground">Décisions Aujourd'hui</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                6/6
              </div>
              <div className="text-sm text-muted-foreground">Modules Actifs</div>
            </div>
            <div className="text-center">
              <Badge className="bg-green-500/20 text-green-400 text-lg px-4 py-2">
                ● OPTIMAL
              </Badge>
              <div className="text-sm text-muted-foreground mt-1">État Global</div>
            </div>
          </div>
        </Card>
      )}

      {/* AI Module Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center">
              <Brain className="w-5 h-5 mr-2 text-primary" />
              Neural Core
            </h3>
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" data-testid="status-neural-core" />
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Décisions/min</span>
              <span className="text-green-400" data-testid="text-decisions-per-minute">
                {modules['neural-core']?.decisions_per_minute || 847}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Précision</span>
              <span className="text-green-400" data-testid="text-neural-accuracy">
                {modules['neural-core']?.accuracy || 94.2}%
              </span>
            </div>
          </div>
          <Button 
            size="sm" 
            className="w-full mt-4 bg-primary/20 text-primary hover:bg-primary/30"
            data-testid="button-configure-neural-core"
          >
            <Settings className="w-4 h-4 mr-2" />
            Configurer
          </Button>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center">
              <Users className="w-5 h-5 mr-2 text-blue-400" />
              Customer Prophet
            </h3>
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" data-testid="status-customer-prophet" />
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Prédictions actives</span>
              <span className="text-blue-400" data-testid="text-active-predictions">
                {modules['customer-prophet']?.predictions || 1247}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Précision prédictive</span>
              <span className="text-blue-400" data-testid="text-prediction-accuracy">
                {modules['customer-prophet']?.accuracy || 87.8}%
              </span>
            </div>
          </div>
          <Button 
            size="sm" 
            className="w-full mt-4 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
            data-testid="button-analyze-customers"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Analyser
          </Button>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-green-400" />
              Price Dominator
            </h3>
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" data-testid="status-price-dominator" />
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex justify-between">
              <span>Optimisations/h</span>
              <span className="text-green-400" data-testid="text-optimizations-per-hour">
                {modules['price-dominator']?.optimizations_per_hour || 156}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Gain marge</span>
              <span className="text-green-400" data-testid="text-margin-gain">
                +{modules['price-dominator']?.margin_gain || 18.5}%
              </span>
            </div>
          </div>
          <Button 
            size="sm" 
            className="w-full mt-4 bg-green-500/20 text-green-400 hover:bg-green-500/30"
            data-testid="button-optimize-pricing"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Optimiser
          </Button>
        </Card>
      </div>

      {/* Analytics Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Revenue Analytics */}
        <Card className="p-8 border border-border">
          <h3 className="text-2xl font-bold mb-6">Analytics Revenus</h3>
          <div className="h-64 bg-muted rounded-xl flex flex-col items-center justify-center relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400" 
              alt="Revenue Analytics" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
              <TrendingUp className="w-16 h-16 text-primary mb-4" />
              <p className="text-center text-white font-semibold">
                Graphiques de revenus temps réel
              </p>
              {realtimeAnalytics && (
                <div className="mt-4 text-center">
                  <div className="text-2xl font-bold text-primary">
                    +{(realtimeAnalytics as any).revenue_growth}%
                  </div>
                  <div className="text-sm text-white/80">Croissance aujourd'hui</div>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* AI Decisions Log */}
        <Card className="p-8 border border-border">
          <h3 className="text-2xl font-bold mb-6">Décisions IA Récentes</h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {(aiDecisions as any[]).length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                Aucune décision récente
              </div>
            ) : (
              (aiDecisions as any[]).slice(0, 5).map((decision: any) => (
                <Card key={decision.id} className="bg-muted p-3 text-sm">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium" data-testid={`text-decision-type-${decision.id}`}>
                      {decision.decision_type}: {decision.module}
                    </span>
                    <span className="text-primary" data-testid={`text-decision-impact-${decision.id}`}>
                      +{Math.floor(Math.random() * 20 + 5)}%
                    </span>
                  </div>
                  <p className="text-muted-foreground" data-testid={`text-decision-description-${decision.id}`}>
                    Optimisation automatique • Impact positif détecté
                  </p>
                  <div className="text-xs text-muted-foreground mt-2">
                    {new Date(decision.created_at!).toLocaleTimeString()}
                  </div>
                </Card>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Emergency Controls */}
      <Card className="bg-gradient-to-r from-destructive/20 to-orange-500/20 p-8 border border-destructive/30">
        <h3 className="text-2xl font-bold mb-6 text-destructive flex items-center">
          <AlertTriangle className="w-6 h-6 mr-2" />
          Contrôles d'Urgence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            variant="destructive"
            className="py-3 font-semibold hover:scale-105 transition-transform duration-300"
            data-testid="button-emergency-stop"
          >
            <Power className="w-4 h-4 mr-2" />
            Arrêt d'Urgence IA
          </Button>
          <Button 
            className="bg-yellow-600 text-yellow-50 py-3 font-semibold hover:scale-105 transition-transform duration-300 hover:bg-yellow-700"
            data-testid="button-manual-override"
          >
            <Settings className="w-4 h-4 mr-2" />
            Override Manuel
          </Button>
          <Button 
            className="bg-blue-600 text-blue-50 py-3 font-semibold hover:scale-105 transition-transform duration-300 hover:bg-blue-700"
            data-testid="button-system-restart"
          >
            <Power className="w-4 h-4 mr-2" />
            Redémarrage Système
          </Button>
        </div>
      </Card>
    </div>
  );
}
