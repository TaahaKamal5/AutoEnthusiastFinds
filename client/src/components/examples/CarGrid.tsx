import CarGrid from '../CarGrid';
import porscheImage from "@assets/generated_images/Porsche_GT3_RS_listing_ebb05973.png";
import mercedesImage from "@assets/generated_images/Mercedes_AMG_GT_listing_27ff21ed.png";
import lamborghiniImage from "@assets/generated_images/Lamborghini_Huracan_listing_54767276.png";

const mockCars = [
  {
    id: "1",
    make: "Porsche",
    model: "911 GT3 RS",
    year: 2023,
    price: 289900,
    mileage: 1250,
    transmission: "PDK",
    exteriorColor: "Guards Red",
    interiorColor: "Black",
    vin: "WP0AB2A99NS171234",
    description: "Pristine",
    images: [porscheImage],
    features: [],
    isFeatured: true,
    isPremium: false,
    location: "Los Angeles, CA",
  },
  {
    id: "2",
    make: "Mercedes-AMG",
    model: "GT Black Series",
    year: 2022,
    price: 425000,
    mileage: 850,
    transmission: "DCT",
    exteriorColor: "White",
    interiorColor: "Red",
    vin: "WDDYJ7JA5MA123456",
    description: "Rare",
    images: [mercedesImage],
    features: [],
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
    transmission: "DCT",
    exteriorColor: "Blue Cepheus",
    interiorColor: "Black Alcantara",
    vin: "ZHWUC4ZF9MLA12345",
    description: "Track-focused",
    images: [lamborghiniImage],
    features: [],
    isFeatured: true,
    isPremium: true,
    location: "Newport Beach, CA",
  },
];

export default function CarGridExample() {
  return (
    <div className="p-6">
      <CarGrid cars={mockCars} onCarClick={(car) => console.log('Clicked:', car)} />
    </div>
  );
}
