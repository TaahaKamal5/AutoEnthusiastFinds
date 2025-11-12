import CarCard from "./CarCard";
import type { Car } from "@shared/schema";

interface CarGridProps {
  cars: Car[];
  onCarClick?: (car: Car) => void;
}

export default function CarGrid({ cars, onCarClick }: CarGridProps) {
  if (cars.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-xl text-muted-foreground">No cars match your filters</p>
        <p className="text-sm text-muted-foreground mt-2">Try adjusting your search criteria</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="grid-cars">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} onClick={() => onCarClick?.(car)} />
      ))}
    </div>
  );
}
