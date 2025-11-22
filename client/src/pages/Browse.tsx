import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useSearch } from "wouter";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Loader2 } from "lucide-react";
import Header from "@/components/Header";
import HorizontalFilterBar from "@/components/HorizontalFilterBar";
import FilterSidebar, { FilterState } from "@/components/FilterSidebar";
import DetailedCarCard from "@/components/DetailedCarCard";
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

export default function Browse() {
  const [, setLocation] = useLocation();
  const searchParams = useSearch();
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(initialFilters);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    const search = params.get("search");
    if (search && search !== searchQuery) {
      setSearchQuery(search);
    }
  }, [searchParams]);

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

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value };
    if (key === "make" && value !== filters.make) {
      newFilters.model = "All Models";
      newFilters.features = [];
    }
    setFilters(newFilters);
    setAppliedFilters(newFilters);
  };

  const handleAdvancedFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    setAppliedFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
    setSearchQuery("");
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setLocation(`/browse?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <HorizontalFilterBar
        filters={appliedFilters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
        onOpenAdvanced={() => setSheetOpen(true)}
        onSearch={handleSearch}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-heading font-bold mb-2">
              Current Auctions
            </h1>
            {isLoading ? (
              <p className="text-muted-foreground">Loading...</p>
            ) : (
              <p className="text-muted-foreground">
                {cars.length} {cars.length === 1 ? 'auction' : 'auctions'} live
              </p>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">No vehicles match your filters</p>
            <p className="text-sm text-muted-foreground mt-2">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="grid-cars">
            {cars.map((car) => (
              <DetailedCarCard key={car.id} car={car} onClick={() => setSelectedCar(car)} />
            ))}
          </div>
        )}
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="left" className="w-full sm:max-w-md p-0">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleAdvancedFilterChange}
            onClearFilters={handleClearFilters}
            isMobile
            onClose={() => setSheetOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <CarDetailModal
        car={selectedCar}
        open={!!selectedCar}
        onOpenChange={(open) => !open && setSelectedCar(null)}
      />
    </div>
  );
}
