import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import AnimatedLogo from "./animated-logo";

const navItems = [
  { path: "/", label: "Accueil", page: "home" },
  { path: "/menu", label: "Menu", page: "menu" },
  { path: "/booking", label: "Réservations", page: "booking" },
  { path: "/customer", label: "Client", page: "customer" },
  { path: "/admin", label: "Admin", page: "admin" },
];

export default function Navigation() {
  const [location] = useLocation();
  const currentCustomer = useStore(state => state.currentCustomer);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass-morphism py-3' : 'py-4'
      } px-6 flex justify-between items-center`}
      data-testid="navigation"
    >
      <Link href="/" data-testid="link-home">
        <div className="flex items-center space-x-3 cursor-pointer">
          <AnimatedLogo />
          <span className="text-xl font-bold gradient-text">Neural Gastronomy</span>
        </div>
      </Link>
      
      <div className="hidden md:flex space-x-6">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            data-testid={`link-${item.page}`}
          >
            <button 
              className={`nav-btn ${location === item.path ? 'active' : ''}`}
            >
              <span className="relative z-10">{item.label}</span>
              {location === item.path && (
                <div className="nav-indicator" />
              )}
            </button>
          </Link>
        ))}
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="relative" data-testid="user-profile">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold">
            {currentCustomer?.name?.charAt(0) || 'A'}
          </div>
          <div 
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-xs text-secondary-foreground"
            data-testid="text-user-points"
          >
            {(currentCustomer?.profile as any)?.clv_score || 0}
          </div>
        </div>
      </div>
    </nav>
  );
}
