import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Calendar, Gauge, Cog, Palette, ChevronLeft, ChevronRight, Check, Phone, Mail } from "lucide-react";
import type { Car } from "@shared/schema";

interface CarDetailModalProps {
  car: Car | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CarDetailModal({ car, open, onOpenChange }: CarDetailModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!car) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0">
        <div className="relative">
          <div className="relative aspect-video bg-muted">
            <img
              src={car.images[currentImageIndex]}
              alt={`${car.year} ${car.make} ${car.model}`}
              className="w-full h-full object-cover"
            />
            {car.images.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
                  onClick={prevImage}
                  data-testid="button-prev-image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 backdrop-blur"
                  onClick={nextImage}
                  data-testid="button-next-image"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {car.images.map((_, idx) => (
                    <button
                      key={idx}
                      className={`h-2 rounded-full transition-all ${
                        idx === currentImageIndex ? "w-8 bg-white" : "w-2 bg-white/50"
                      }`}
                      onClick={() => setCurrentImageIndex(idx)}
                      data-testid={`button-image-${idx}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <DialogHeader className="p-6 pb-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <DialogTitle className="text-3xl font-heading font-bold mb-2">
                  {car.year} {car.make} {car.model}
                </DialogTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{car.location}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-4xl font-heading font-bold text-primary" data-testid="text-detail-price">
                  ${car.price.toLocaleString()}
                </p>
                <div className="flex gap-2 mt-2 justify-end">
                  {car.isFeatured && <Badge className="bg-primary text-primary-foreground">Featured</Badge>}
                  {car.isPremium && <Badge className="bg-accent text-accent-foreground">Premium</Badge>}
                </div>
              </div>
            </div>
          </DialogHeader>

          <div className="px-6 pb-6 grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-heading font-semibold text-lg mb-3">Key Specifications</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Year</p>
                      <p className="font-medium">{car.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Gauge className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Mileage</p>
                      <p className="font-medium">{car.mileage.toLocaleString()} miles</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Cog className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Transmission</p>
                      <p className="font-medium">{car.transmission}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Palette className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Exterior / Interior</p>
                      <p className="font-medium">{car.exteriorColor} / {car.interiorColor}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-heading font-semibold text-lg mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{car.description}</p>
              </div>

              {car.features.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-heading font-semibold text-lg mb-3">Features & Options</h3>
                    <div className="grid grid-cols-1 gap-2">
                      {car.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-4">
              <div className="bg-muted/50 rounded-md p-6">
                <h3 className="font-heading font-semibold text-lg mb-4">Contact Seller</h3>
                <div className="space-y-3">
                  <Button className="w-full gap-2" data-testid="button-call-seller">
                    <Phone className="h-4 w-4" />
                    Call Seller
                  </Button>
                  <Button variant="outline" className="w-full gap-2" data-testid="button-email-seller">
                    <Mail className="h-4 w-4" />
                    Email Inquiry
                  </Button>
                </div>
              </div>

              <div className="bg-muted/50 rounded-md p-6">
                <h3 className="font-heading font-semibold text-lg mb-3">Vehicle Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">VIN</span>
                    <span className="font-mono">{car.vin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Stock ID</span>
                    <span className="font-mono">{car.id.slice(0, 8).toUpperCase()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
