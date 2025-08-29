import { useStore } from "@/lib/store";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Gift, Star, Crown } from "lucide-react";

const rewards = [
  {
    id: 1,
    name: "Dessert Offert",
    points: 500,
    available: true,
    icon: "🍰"
  },
  {
    id: 2,
    name: "Réduction 20%",
    points: 1000,
    available: true,
    icon: "💸"
  },
  {
    id: 3,
    name: "Menu Dégustation VIP",
    points: 5000,
    available: false,
    icon: "👑"
  }
];

export default function CustomerPage() {
  const { currentCustomer, favorites, dishes } = useStore();

  if (!currentCustomer) {
    return (
      <div className="mx-4 text-center">
        <Card className="max-w-md mx-auto p-8">
          <h2 className="text-2xl font-bold mb-4">Accès Client Requis</h2>
          <p className="text-muted-foreground">Veuillez vous connecter pour accéder à votre profil.</p>
        </Card>
      </div>
    );
  }

  const customerPoints = (currentCustomer.profile as any)?.clv_score || 0;
  const nextTierPoints = 5000;
  const progressPercent = (customerPoints / nextTierPoints) * 100;

  return (
    <div className="page-transition mx-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-text mb-4">Espace Client VIP</h1>
        <p className="text-xl text-muted-foreground">Votre profil gastronomique personnalisé</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Card */}
        <Card className="p-8 border border-border">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-yellow-600 rounded-full flex items-center justify-center text-3xl font-bold text-primary-foreground mx-auto mb-4">
              {currentCustomer.name.charAt(0)}
            </div>
            <h2 className="text-2xl font-bold" data-testid="text-customer-name">
              {currentCustomer.name}
            </h2>
            <div className="flex items-center justify-center space-x-2 mt-2">
              <Badge className="bg-primary text-primary-foreground">
                <Crown className="w-4 h-4 mr-1" />
                Client {(currentCustomer.profile as any)?.segment || 'VIP'} Gold
              </Badge>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-border">
              <span className="text-muted-foreground">Visites</span>
              <span className="font-bold text-xl" data-testid="text-customer-visits">
                {(currentCustomer.profile as any)?.behavior_patterns?.frequency === 'weekly' ? '12' : '8'}
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border">
              <span className="text-muted-foreground">Points Fidélité</span>
              <span className="font-bold text-xl text-primary" data-testid="text-customer-points">
                {customerPoints.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-muted-foreground">Plats Favoris</span>
              <span className="font-bold text-xl" data-testid="text-customer-favorites">
                {favorites.length}
              </span>
            </div>
          </div>

          {/* Progress to next tier */}
          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">Progression vers Elite</span>
              <span className="text-sm text-primary">{customerPoints}/{nextTierPoints}</span>
            </div>
            <Progress value={Math.min(progressPercent, 100)} className="h-3" />
          </div>
        </Card>

        {/* Loyalty Rewards */}
        <Card className="p-8 border border-border">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <Gift className="w-6 h-6 mr-2 text-primary" />
            Récompenses Disponibles
          </h3>
          <div className="space-y-4">
            {rewards.map((reward) => (
              <Card 
                key={reward.id} 
                className={`p-4 border border-border flex items-center justify-between ${
                  !reward.available ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">{reward.icon}</div>
                  <div>
                    <h4 className="font-semibold" data-testid={`text-reward-name-${reward.id}`}>
                      {reward.name}
                    </h4>
                    <p className="text-muted-foreground text-sm" data-testid={`text-reward-points-${reward.id}`}>
                      {reward.points} points
                    </p>
                  </div>
                </div>
                <Button 
                  className={`${
                    reward.available && customerPoints >= reward.points
                      ? 'bg-primary text-primary-foreground hover:scale-105' 
                      : 'bg-muted text-muted-foreground cursor-not-allowed'
                  } transition-transform`}
                  disabled={!reward.available || customerPoints < reward.points}
                  data-testid={`button-redeem-reward-${reward.id}`}
                >
                  {reward.available && customerPoints >= reward.points ? 'Échanger' : 'Bientôt...'}
                </Button>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="mt-8 pt-6 border-t border-border">
            <h4 className="text-lg font-semibold mb-4">Activité Récente</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Star className="w-4 h-4 text-primary" />
                <span className="text-sm">+50 points - Visite du 15 Nov 2023</span>
              </div>
              <div className="flex items-center space-x-3">
                <Gift className="w-4 h-4 text-green-400" />
                <span className="text-sm">Dessert offert utilisé - 12 Nov 2023</span>
              </div>
              <div className="flex items-center space-x-3">
                <Star className="w-4 h-4 text-primary" />
                <span className="text-sm">+75 points - Visite du 8 Nov 2023</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
