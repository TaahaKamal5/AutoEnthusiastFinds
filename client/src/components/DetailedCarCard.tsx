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
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-200 flex flex-col h-full"
      onClick={onClick}
      data-testid={`card-detailed-car-${car.id}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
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

      <div className="p-4 flex-1 flex flex-col">
        <div className="mb-2">
          <h3 className="text-lg font-heading font-semibold mb-1 line-clamp-1" data-testid="text-detailed-car-name">
            {car.year} {car.make} {car.model}
          </h3>
          <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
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

        <p className="text-sm text-foreground leading-relaxed mb-3 line-clamp-3 flex-1">
          {car.description}
        </p>

        <div className="flex items-center justify-between gap-2 pt-2 border-t">
          <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
            <MapPin className="h-3 w-3 flex-shrink-0" />
            <span className="truncate">{car.location}</span>
          </div>
          <p className="text-xl font-heading font-bold text-primary whitespace-nowrap" data-testid="text-detailed-car-price">
            ${car.price.toLocaleString()}
          </p>
        </div>
      </div>
    </Card>
  );
}
