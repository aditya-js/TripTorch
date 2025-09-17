import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
// import { Checkbox } from "../ui/checkbox";
// import { Slider } from "../ui/slider";
import { useSearchStore } from "../../stores/searchStore";

const RestaurantFilters: React.FC = () => {
  const { filters, setFilters, clearFilters } = useSearchStore();

  const cuisines = [
    "North Indian",
    "South Indian",
    "Chinese",
    "Italian",
    "Continental",
    "Mughlai",
    "Punjabi",
    "Bengali",
    "Gujarati",
    "Rajasthani",
  ];

  const priceRanges = ["₹", "₹₹", "₹₹₹", "₹₹₹₹"];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-4">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">Filters</CardTitle>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear All
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Price Range */}
          <div>
            <h3 className="font-medium mb-3">Price Range</h3>
            <div className="grid grid-cols-2 gap-2">
              {priceRanges.map((price) => (
                <Button
                  key={price}
                  variant={filters.priceRange === price ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilters({ priceRange: price })}
                >
                  {price}
                </Button>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div>
            <h3 className="font-medium mb-3">Minimum Rating</h3>
            {/* <Slider
              value={[filters.rating || 0]}
              onValueChange={([value]) => setFilters({ rating: value })}
              max={5}
              step={0.5}
              className="w-full"
            /> */}
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>0</span>
              <span>{filters.rating || 0}+</span>
              <span>5</span>
            </div>
          </div>

          {/* Cuisine */}
          <div>
            <h3 className="font-medium mb-3">Cuisine</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {cuisines.map((cuisine) => (
                <div key={cuisine} className="flex items-center space-x-2">
                  <Checkbox
                    id={cuisine}
                    checked={filters.cuisine?.includes(cuisine) || false}
                    onCheckedChange={(checked) => {
                      const currentCuisines = filters.cuisine || [];
                      if (checked) {
                        setFilters({ cuisine: [...currentCuisines, cuisine] });
                      } else {
                        setFilters({
                          cuisine: currentCuisines.filter((c) => c !== cuisine),
                        });
                      }
                    }}
                  />
                  <label
                    htmlFor={cuisine}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {cuisine}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Distance */}
          <div>
            <h3 className="font-medium mb-3">Distance</h3>
            {/* <Slider
              value={[filters.radius || 5]}
              onValueChange={([value]) => setFilters({ radius: value })}
              max={25}
              step={1}
              className="w-full"
            /> */}
            <div className="flex justify-between text-sm text-muted-foreground mt-1">
              <span>1km</span>
              <span>{filters.radius || 5}km</span>
              <span>25km</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RestaurantFilters;
