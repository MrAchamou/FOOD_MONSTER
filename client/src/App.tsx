import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navigation from "@/components/navigation";
import HomePage from "@/pages/home";
import MenuPage from "@/pages/menu";
import BookingPage from "@/pages/booking";
import CustomerPage from "@/pages/customer";
import AdminPage from "@/pages/admin";
import NotFound from "@/pages/not-found";
import { useStore } from "@/lib/store";
import { useEffect } from "react";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-24 pb-16">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/menu" component={MenuPage} />
          <Route path="/booking" component={BookingPage} />
          <Route path="/customer" component={CustomerPage} />
          <Route path="/admin" component={AdminPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      
      <footer className="py-8 px-4 border-t border-border text-center text-muted-foreground text-sm">
        <p>© 2024 Neural Gastronomy. Dominion Absolu de la Restauration Digitale.</p>
        <p className="mt-2">Propulsé par Intelligence Artificielle Avancée</p>
      </footer>
    </div>
  );
}

function App() {
  const initializeWebSocket = useStore(state => state.initializeWebSocket);

  useEffect(() => {
    initializeWebSocket();
  }, [initializeWebSocket]);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
