import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useStore } from "@/lib/store";
import { Heart, ShoppingCart } from "lucide-react";
import type { Dish } from "@shared/schema";

export default function MenuPage() {
  const { favorites, toggleFavorite, currentCustomer } = useStore();

  const { data: dishes = [], isLoading } = useQuery<Dish[]>({
    queryKey: ['/api/dishes'],
  });

  const { data: optimizedMenu } = useQuery({
    queryKey: ['/api/menu/optimized', currentCustomer?.id],
    enabled: !!currentCustomer?.id,
  });

  if (isLoading) {
    return (
      <div className="mx-4 text-center">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card rounded-2xl h-96 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="page-transition mx-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold gradient-text mb-4">Menu Gastronomique</h1>
        <p className="text-xl text-muted-foreground">Optimisé par Intelligence Artificielle</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {dishes.map((dish) => {
          const isFavorite = favorites.includes(dish.id);
          const stockLevel = (dish.stock || 0) > 5 ? 'high' : (dish.stock || 0) > 2 ? 'medium' : 'low';
          
          return (
            <Card key={dish.id} className="bg-card rounded-2xl overflow-hidden border border-border card-hover">
              <img 
                src={dish.image_url || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"} 
                alt={dish.name} 
                className="w-full h-48 object-cover"
                data-testid={`img-dish-${dish.id}`}
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold" data-testid={`text-dish-name-${dish.id}`}>
                    {dish.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    {(dish.ai_tags as any)?.includes('populaire') && (
                      <Badge className="bg-primary text-primary-foreground">POPULAIRE</Badge>
                    )}
                    {(dish.ai_tags as any)?.includes('premium') && (
                      <Badge className="bg-secondary text-secondary-foreground">PREMIUM</Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(dish.id)}
                      className="text-primary hover:text-yellow-600 transition-colors p-1"
                      data-testid={`button-favorite-${dish.id}`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                    </Button>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4" data-testid={`text-dish-description-${dish.id}`}>
                  {dish.description}
                </p>
                
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-primary" data-testid={`text-dish-price-${dish.id}`}>
                    {dish.price}€
                  </span>
                  <span 
                    className={`text-sm ${
                      stockLevel === 'low' ? 'text-destructive' : 
                      stockLevel === 'medium' ? 'text-yellow-400' : 'text-green-400'
                    }`}
                    data-testid={`text-dish-stock-${dish.id}`}
                  >
                    Stock: {dish.stock} portions
                  </span>
                </div>
                
                <Button 
                  className="w-full bg-gradient-to-r from-primary to-yellow-600 text-primary-foreground py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300"
                  data-testid={`button-add-to-cart-${dish.id}`}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Ajouter à la Commande
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
