import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FilterSidebar, { FilterState } from "@/components/FilterSidebar";
import CarGrid from "@/components/CarGrid";
import CarDetailModal from "@/components/CarDetailModal";
import type { Car } from "@shared/schema";
import porscheImage from "@assets/generated_images/Porsche_GT3_RS_listing_ebb05973.png";
import mercedesImage from "@assets/generated_images/Mercedes_AMG_GT_listing_27ff21ed.png";
import lamborghiniImage from "@assets/generated_images/Lamborghini_Huracan_listing_54767276.png";
import audiImage from "@assets/generated_images/Audi_R8_listing_093f063a.png";
import mclarenImage from "@assets/generated_images/McLaren_720S_listing_338af06b.png";
import heroImage from "@assets/generated_images/Hero_BMW_M3_studio_shot_13bf66da.png";

const initialFilters: FilterState = {
  make: "All Makes",
  model: "All Models",
  yearRange: [2015, 2024],
  priceRange: [50000, 500000],
  mileageMax: 100000,
  transmission: "Any",
  features: [],
};

//todo: remove mock functionality
const mockCars: Car[] = [
  {
    id: "1",
    make: "Porsche",
    model: "911 GT3 RS",
    year: 2023,
    price: 289900,
    mileage: 1250,
    transmission: "7-Speed PDK",
    exteriorColor: "Guards Red",
    interiorColor: "Black Leather",
    vin: "WP0AB2A99NS171234",
    description: "Pristine 2023 Porsche 911 GT3 RS in Guards Red. Track-focused masterpiece with full options.",
    images: [porscheImage],
    features: ["Carbon Ceramic Brakes", "Weissach Package", "Magnesium Wheels", "Front Axle Lift"],
    isFeatured: true,
    isPremium: true,
    location: "Los Angeles, CA",
  },
  {
    id: "2",
    make: "Mercedes-AMG",
    model: "GT Black Series",
    year: 2022,
    price: 425000,
    mileage: 850,
    transmission: "7-Speed DCT",
    exteriorColor: "Designo White",
    interiorColor: "Red/Black Nappa",
    vin: "WDDYJ7JA5MA123456",
    description: "Rare AMG GT Black Series with extensive carbon fiber. Ultimate expression of AMG performance.",
    images: [mercedesImage],
    features: ["AMG Track Package", "Carbon Fiber Aero Kit", "Ceramic Brakes", "AMG Ride Control"],
    isFeatured: false,
    isPremium: true,
    location: "Miami, FL",
  },
  {
    id: "3",
    make: "Lamborghini",
    model: "Huracan STO",
    year: 2023,
    price: 349000,
    mileage: 450,
    transmission: "7-Speed DCT",
    exteriorColor: "Blue Cepheus",
    interiorColor: "Black Alcantara",
    vin: "ZHWUC4ZF9MLA12345",
    description: "Track-focused Huracan STO with extensive carbon fiber and aerodynamics package.",
    images: [lamborghiniImage],
    features: ["Carbon Fiber Aero", "Titanium Exhaust", "Cofango Design", "Magnetorheological Suspension"],
    isFeatured: true,
    isPremium: false,
    location: "Newport Beach, CA",
  },
  {
    id: "4",
    make: "Audi",
    model: "R8 V10 Plus",
    year: 2021,
    price: 189900,
    mileage: 3200,
    transmission: "7-Speed DCT",
    exteriorColor: "Suzuka Grey",
    interiorColor: "Black/Red Fine Nappa",
    vin: "WUAKBAFX8M901234",
    description: "Stunning R8 V10 Plus with naturally aspirated 5.2L V10. Daily exotic with supercar performance.",
    images: [audiImage],
    features: ["Carbon Ceramic Brakes", "Laser Headlights", "Carbon Exterior Package", "Bang & Olufsen Audio"],
    isFeatured: false,
    isPremium: false,
    location: "Scottsdale, AZ",
  },
  {
    id: "5",
    make: "McLaren",
    model: "720S Spider",
    year: 2022,
    price: 315000,
    mileage: 1800,
    transmission: "7-Speed DCT",
    exteriorColor: "MSO Verde Mantis",
    interiorColor: "Carbon Black Alcantara",
    vin: "SBM14DCA2MW005678",
    description: "Stunning MSO Verde Mantis 720S Spider. Retractable hardtop convertible with otherworldly performance.",
    images: [mclarenImage],
    features: ["MSO Paint", "Carbon Fiber Exterior Pack", "Sports Exhaust", "McLaren Track Telemetry"],
    isFeatured: true,
    isPremium: true,
    location: "Dallas, TX",
  },
  {
    id: "6",
    make: "BMW",
    model: "M3",
    year: 2024,
    price: 119900,
    mileage: 850,
    transmission: "6-Speed Manual",
    exteriorColor: "Frozen Black Metallic",
    interiorColor: "Merino Leather",
    vin: "WBS8M9C05RCJ12345",
    description: "Brand new G80 M3 Competition with rare manual transmission. Executive Package and carbon options.",
    images: [heroImage],
    features: ["Executive Package", "M Carbon Bucket Seats", "M Carbon Exterior Package", "Competition Package"],
    isFeatured: false,
    isPremium: false,
    location: "San Francisco, CA",
  },
];

export default function Home() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(initialFilters);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  //todo: remove mock functionality
  const filteredCars = mockCars.filter((car) => {
    if (appliedFilters.make !== "All Makes" && car.make !== appliedFilters.make) return false;
    if (appliedFilters.model !== "All Models" && car.model !== appliedFilters.model) return false;
    if (car.year < appliedFilters.yearRange[0] || car.year > appliedFilters.yearRange[1]) return false;
    if (car.price < appliedFilters.priceRange[0] || car.price > appliedFilters.priceRange[1]) return false;
    if (car.mileage > appliedFilters.mileageMax) return false;
    if (appliedFilters.transmission !== "Any" && car.transmission !== appliedFilters.transmission) return false;
    if (appliedFilters.features.length > 0) {
      const hasAllFeatures = appliedFilters.features.every(f => car.features.includes(f));
      if (!hasAllFeatures) return false;
    }
    return true;
  });

  const handleFilterChange = (newFilters: FilterState) => {
    setAppliedFilters(newFilters);
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={(query) => console.log("Search:", query)} />
      <HeroSection onSearch={(query) => console.log("Hero search:", query)} />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-heading font-semibold">
              Browse Listings
            </h2>
            <p className="text-muted-foreground mt-1">
              {filteredCars.length} {filteredCars.length === 1 ? 'vehicle' : 'vehicles'} available
            </p>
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
            <CarGrid cars={filteredCars} onCarClick={setSelectedCar} />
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
