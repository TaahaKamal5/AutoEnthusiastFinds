import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import type { Car } from "@shared/schema";

interface CarCardProps {
  car: Car;
  onClick?: () => void;
}

export default function CarCard({ car, onClick }: CarCardProps) {
  return (
    <Card
      className="group overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-200"
      onClick={onClick}
      data-testid={`card-car-${car.id}`}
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

      <CardContent className="p-6">
        <h3 className="text-xl font-heading font-semibold mb-2 line-clamp-1" data-testid="text-car-name">
          {car.year} {car.make} {car.model}
        </h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <span>{car.mileage.toLocaleString()} mi</span>
          <span>•</span>
          <span>{car.transmission}</span>
          <span>•</span>
          <span>{car.exteriorColor}</span>
        </div>

        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
          <MapPin className="h-3 w-3" />
          <span className="line-clamp-1">{car.location}</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-2xl font-heading font-bold text-primary" data-testid="text-car-price">
              ${car.price.toLocaleString()}
            </p>
          </div>
          <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-details">
            View Details
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
