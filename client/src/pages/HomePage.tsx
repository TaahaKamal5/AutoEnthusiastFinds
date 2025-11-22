import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DetailedCarCard from "@/components/DetailedCarCard";
import CarDetailModal from "@/components/CarDetailModal";
import { useState } from "react";
import type { Car } from "@shared/schema";

export default function HomePage() {
  const [, setLocation] = useLocation();
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const handleSearch = (query: string) => {
    setLocation(`/browse?search=${encodeURIComponent(query)}`);
  };

  const { data: m3Cars, isLoading } = useQuery<Car[]>({
    queryKey: ['/api/cars?make=BMW&model=G80 M3']
  });

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />
      <HeroSection onSearch={handleSearch} />
      
      {/* Popular Vehicles Section */}
      <div className="bg-muted/30 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6" data-testid="text-popular-vehicles">
            Popular Vehicles
          </h2>
          
          {isLoading ? (
            <div className="flex gap-4 overflow-x-auto pb-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex-shrink-0 w-[300px] md:w-[350px] h-[400px] bg-muted animate-pulse rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide" data-testid="container-popular-vehicles">
              {m3Cars?.map((car) => (
                <div key={car.id} className="flex-shrink-0 w-[300px] md:w-[350px]">
                  <DetailedCarCard car={car} onClick={() => setSelectedCar(car)} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold mb-4">
            Premium Enthusiast Vehicles
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover meticulously curated high-performance vehicles from the world's most prestigious manufacturers.
            Every listing features detailed specifications and transparent history.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-heading font-bold text-primary">8</span>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Premium Listings</h3>
            <p className="text-sm text-muted-foreground">
              Carefully vetted vehicles from trusted sellers
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-heading font-bold text-accent">✓</span>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Detailed Specs</h3>
            <p className="text-sm text-muted-foreground">
              Comprehensive information on every vehicle
            </p>
          </div>

          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl font-heading font-bold text-primary">★</span>
            </div>
            <h3 className="font-heading font-semibold text-lg mb-2">Enthusiast Focused</h3>
            <p className="text-sm text-muted-foreground">
              Built by car enthusiasts, for car enthusiasts
            </p>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => setLocation("/browse")}
            className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-lg font-medium text-primary-foreground hover-elevate active-elevate-2"
            data-testid="button-browse-listings"
          >
            Browse All Listings
          </button>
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
