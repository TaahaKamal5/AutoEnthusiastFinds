import { useState } from "react";
import CarDetailModal from "../CarDetailModal";
import { Button } from "@/components/ui/button";
import porscheImage from "@assets/generated_images/Porsche_GT3_RS_listing_ebb05973.png";

const mockCar = {
  id: "car-123-abc",
  make: "Porsche",
  model: "911 GT3 RS",
  year: 2023,
  price: 289900,
  mileage: 1250,
  transmission: "7-Speed PDK",
  exteriorColor: "Guards Red",
  interiorColor: "Black Leather with Alcantara",
  vin: "WP0AB2A99NS171234",
  description:
    "Pristine 2023 Porsche 911 GT3 RS in the iconic Guards Red. This track-focused masterpiece combines cutting-edge technology with pure driving engagement. Equipped with the legendary 4.0L naturally aspirated flat-six engine producing 518 hp, this car represents the pinnacle of Porsche's engineering prowess. Meticulously maintained with full service history and always garage-kept.",
  images: [porscheImage, porscheImage, porscheImage],
  features: [
    "Carbon Ceramic Brakes (PCCB)",
    "Weissach Package",
    "Magnesium Wheels",
    "Front Axle Lift System",
    "Club Sport Package",
    "Sport Chrono Package",
    "LED Matrix Headlights",
    "BOSE Surround Sound",
    "Carbon Fiber Exterior Package",
    "GT Silver Painted Brake Calipers",
  ],
  isFeatured: true,
  isPremium: true,
  location: "Los Angeles, CA",
};

export default function CarDetailModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6">
      <Button onClick={() => setOpen(true)}>Open Car Detail</Button>
      <CarDetailModal car={mockCar} open={open} onOpenChange={setOpen} />
    </div>
  );
}
