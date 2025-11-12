import CarCard from '../CarCard';
import porscheImage from "@assets/generated_images/Porsche_GT3_RS_listing_ebb05973.png";

const mockCar = {
  id: "1",
  make: "Porsche",
  model: "911 GT3 RS",
  year: 2023,
  price: 289900,
  mileage: 1250,
  transmission: "PDK",
  exteriorColor: "Guards Red",
  interiorColor: "Black Leather",
  vin: "WP0AB2A99NS171234",
  description: "Pristine example with full options",
  images: [porscheImage],
  features: ["Carbon Ceramic Brakes", "Weissach Package", "Magnesium Wheels"],
  isFeatured: true,
  isPremium: false,
  location: "Los Angeles, CA",
};

export default function CarCardExample() {
  return (
    <div className="max-w-sm">
      <CarCard car={mockCar} onClick={() => console.log('Card clicked')} />
    </div>
  );
}
