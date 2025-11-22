import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Gauge } from "lucide-react";
import type { Car } from "@shared/schema";

interface DetailedCarCardProps {
  car: Car;
  onClick?: () => void;
}

export default function DetailedCarCard({ car, onClick }: DetailedCarCardProps) {
  return (
    <Card
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-200"
      onClick={onClick}
      data-testid={`card-detailed-car-${car.id}`}
    >
      <div className="md:flex">
        <div className="relative md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden flex-shrink-0">
          <img
            src={car.images[0]}
            alt={`${car.year} ${car.make} ${car.model}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            {car.isFeatured && (
              <Badge className="bg-primary text-primary-foreground border-primary-border" data-testid="badge-featured">
                Featured
              </Badge>
            )}
            {car.isPremium && (
              <Badge className="bg-accent text-accent-foreground border-accent-border" data-testid="badge-premium">
                Premium
              </Badge>
            )}
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h3 className="text-xl font-heading font-semibold mb-1" data-testid="text-detailed-car-name">
                {car.year} {car.make} {car.model}
              </h3>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span>{car.year}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Gauge className="h-3 w-3" />
                  <span>{car.mileage.toLocaleString()} mi</span>
                </div>
                <span>{car.transmission}</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-2xl font-heading font-bold text-primary" data-testid="text-detailed-car-price">
                ${car.price.toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-sm text-foreground leading-relaxed mb-4 line-clamp-3">
            {car.description}
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-auto">
            <MapPin className="h-3 w-3 flex-shrink-0" />
            <span className="line-clamp-1">{car.location}</span>
            <span className="mx-2">•</span>
            <span className="text-muted-foreground">{car.exteriorColor}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
