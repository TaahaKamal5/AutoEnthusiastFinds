import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal, Loader2 } from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FilterSidebar, { FilterState } from "@/components/FilterSidebar";
import CarGrid from "@/components/CarGrid";
import CarDetailModal from "@/components/CarDetailModal";
import type { Car } from "@shared/schema";

const initialFilters: FilterState = {
  make: "All Makes",
  model: "All Models",
  yearRange: [2015, 2024],
  priceRange: [50000, 500000],
  mileageMax: 100000,
  transmission: "Any",
  features: [],
};


export default function Home() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(initialFilters);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const buildQueryParams = () => {
    const params = new URLSearchParams();
    
    if (appliedFilters.make && appliedFilters.make !== "All Makes") {
      params.append("make", appliedFilters.make);
    }
    if (appliedFilters.model && appliedFilters.model !== "All Models") {
      params.append("model", appliedFilters.model);
    }
    params.append("yearMin", appliedFilters.yearRange[0].toString());
    params.append("yearMax", appliedFilters.yearRange[1].toString());
    params.append("priceMin", appliedFilters.priceRange[0].toString());
    params.append("priceMax", appliedFilters.priceRange[1].toString());
    params.append("mileageMax", appliedFilters.mileageMax.toString());
    
    if (appliedFilters.transmission && appliedFilters.transmission !== "Any") {
      params.append("transmission", appliedFilters.transmission);
    }
    if (appliedFilters.features.length > 0) {
      params.append("features", JSON.stringify(appliedFilters.features));
    }
    if (searchQuery) {
      params.append("search", searchQuery);
    }
    
    return params.toString();
  };

  const { data: cars = [], isLoading } = useQuery<Car[]>({
    queryKey: ["/api/cars", appliedFilters, searchQuery],
    queryFn: async () => {
      const queryParams = buildQueryParams();
      const response = await fetch(`/api/cars?${queryParams}`);
      if (!response.ok) throw new Error("Failed to fetch cars");
      return response.json();
    },
  });

  const handleFilterChange = (newFilters: FilterState) => {
    setAppliedFilters(newFilters);
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    console.log("Search:", query);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <HeroSection onSearch={handleSearch} />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-heading font-semibold">
              Browse Listings
            </h2>
            {isLoading ? (
              <p className="text-muted-foreground mt-1">Loading...</p>
            ) : (
              <p className="text-muted-foreground mt-1">
                {cars.length} {cars.length === 1 ? 'vehicle' : 'vehicles'} available
              </p>
            )}
          </div>

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden gap-2" data-testid="button-open-filters">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:max-w-md p-0">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
                isMobile
                onClose={() => setSheetOpen(false)}
              />
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-6">
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <CarGrid cars={cars} onCarClick={setSelectedCar} />
            )}
          </main>
        </div>
      </div>

      <CarDetailModal
        car={selectedCar}
        open={!!selectedCar}
        onOpenChange={(open) => !open && setSelectedCar(null)}
      />
    </div>
  );
}
