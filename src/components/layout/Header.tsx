import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, Menu, User, MapPin } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
//import { useUserStore } from "../../stores/userStore";
import { useSearchStore } from "../../stores/searchStore";

const Header: React.FC = () => {
  const location = useLocation();
  //const { isAuthenticated } = useUserStore();
  const isAuthenticated = false;
  const { searchQuery, setSearchQuery } = useSearchStore();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-6 w-6" />
            <span className="font-bold text-xl">TripTorch</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link
              to="/restaurants"
              className={`transition-colors hover:text-foreground/80 ${
                location.pathname === "/restaurants"
                  ? "text-foreground"
                  : "text-foreground/60"
              }`}
            >
              Restaurants
            </Link>
            <Link
              to="/attractions"
              className={`transition-colors hover:text-foreground/80 ${
                location.pathname === "/attractions"
                  ? "text-foreground"
                  : "text-foreground/60"
              }`}
            >
              Attractions
            </Link>
            <Link
              to="/itinerary"
              className={`transition-colors hover:text-foreground/80 ${
                location.pathname === "/itinerary"
                  ? "text-foreground"
                  : "text-foreground/60"
              }`}
            >
              My Trips
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search locations, restaurants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 w-64"
            />
          </div>

          {isAuthenticated ? (
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link to="/signup">Sign Up</Link>
              </Button>
            </div>
          )}

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
