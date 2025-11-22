import { storage } from "./storage";
import type { InsertCar } from "@shared/schema";

const SEED_CARS: InsertCar[] = [
  {
    make: "Porsche",
    model: "911 GT3 RS",
    year: 2023,
    price: 289900,
    mileage: 1250,
    transmission: "7-Speed PDK",
    exteriorColor: "Guards Red",
    interiorColor: "Black Leather",
    vin: "WP0AB2A99NS171234",
    description: "Pristine 2023 Porsche 911 GT3 RS in the iconic Guards Red. This track-focused masterpiece combines cutting-edge technology with pure driving engagement. Equipped with the legendary 4.0L naturally aspirated flat-six engine producing 518 hp, this car represents the pinnacle of Porsche's engineering prowess. Meticulously maintained with full service history and always garage-kept.",
    images: ["/assets/generated_images/Porsche_GT3_RS_listing_ebb05973.png"],
    features: ["Carbon Ceramic Brakes (PCCB)", "Weissach Package", "Magnesium Wheels", "Front Axle Lift System", "Club Sport Package", "Sport Chrono Package"],
    isFeatured: true,
    isPremium: true,
    location: "Los Angeles, CA",
  },
  {
    make: "Mercedes-AMG",
    model: "GT Black Series",
    year: 2022,
    price: 425000,
    mileage: 850,
    transmission: "7-Speed DCT",
    exteriorColor: "Designo White",
    interiorColor: "Red/Black Nappa",
    vin: "WDDYJ7JA5MA123456",
    description: "Rare AMG GT Black Series with extensive carbon fiber. Ultimate expression of AMG performance with the most powerful AMG V8 engine ever produced. Features active aerodynamics, advanced suspension, and track-focused engineering. This vehicle represents the absolute pinnacle of Mercedes-AMG engineering.",
    images: ["/assets/generated_images/Mercedes_AMG_GT_listing_27ff21ed.png"],
    features: ["AMG Track Package", "Carbon Fiber Aero Kit", "Ceramic Brakes", "AMG Ride Control", "Performance Seats", "Burmester Sound System"],
    isFeatured: false,
    isPremium: true,
    location: "Miami, FL",
  },
  {
    make: "Lamborghini",
    model: "Huracan STO",
    year: 2023,
    price: 349000,
    mileage: 450,
    transmission: "7-Speed DCT",
    exteriorColor: "Blue Cepheus",
    interiorColor: "Black Alcantara",
    vin: "ZHWUC4ZF9MLA12345",
    description: "Track-focused Huracan STO (Super Trofeo Omologata) with extensive carbon fiber and aerodynamics package. Derived directly from Lamborghini's racing heritage, this vehicle offers unparalleled performance with its naturally aspirated V10 engine. Features the innovative Cofango design and advanced aerodynamics.",
    images: ["/assets/generated_images/Lamborghini_Huracan_listing_54767276.png"],
    features: ["Carbon Fiber Aero", "Titanium Exhaust", "Cofango Design", "Magnetorheological Suspension", "LDVI Dynamics System", "Carbon Ceramic Brakes"],
    isFeatured: true,
    isPremium: false,
    location: "Newport Beach, CA",
  },
  {
    make: "Audi",
    model: "R8 V10 Plus",
    year: 2021,
    price: 189900,
    mileage: 3200,
    transmission: "7-Speed DCT",
    exteriorColor: "Suzuka Grey",
    interiorColor: "Black/Red Fine Nappa",
    vin: "WUAKBAFX8M901234",
    description: "Stunning R8 V10 Plus with naturally aspirated 5.2L V10. Daily exotic with supercar performance and the reliability you'd expect from Audi. Features Quattro all-wheel drive for year-round usability combined with thrilling performance. Full service history and always maintained by authorized Audi dealer.",
    images: ["/assets/generated_images/Audi_R8_listing_093f063a.png"],
    features: ["Carbon Ceramic Brakes", "Laser Headlights", "Carbon Exterior Package", "Bang & Olufsen Audio", "Dynamic Steering", "Magnetic Ride"],
    isFeatured: false,
    isPremium: false,
    location: "Scottsdale, AZ",
  },
  {
    make: "McLaren",
    model: "720S Spider",
    year: 2022,
    price: 315000,
    mileage: 1800,
    transmission: "7-Speed DCT",
    exteriorColor: "MSO Verde Mantis",
    interiorColor: "Carbon Black Alcantara",
    vin: "SBM14DCA2MW005678",
    description: "Stunning MSO Verde Mantis 720S Spider. Retractable hardtop convertible with otherworldly performance from its twin-turbo V8. Features McLaren Special Operations (MSO) custom paint and options. The perfect combination of open-air motoring and track-focused performance.",
    images: ["/assets/generated_images/McLaren_720S_listing_338af06b.png"],
    features: ["MSO Paint", "Carbon Fiber Exterior Pack", "Sports Exhaust", "McLaren Track Telemetry", "Bowers & Wilkins Audio", "Stealth Pack"],
    isFeatured: true,
    isPremium: true,
    location: "Dallas, TX",
  },
  {
    make: "BMW",
    model: "G80 M3",
    year: 2024,
    price: 119900,
    mileage: 850,
    transmission: "6-Speed Manual",
    exteriorColor: "Frozen Black Metallic",
    interiorColor: "Merino Leather",
    vin: "WBS8M9C05RCJ12345",
    description: "Brand new G80 M3 Competition with rare manual transmission and Executive Package. Carbon fiber exterior and bucket seats create the perfect blend of luxury and performance. This is the ultimate driving machine for enthusiasts who demand the engaging experience of a manual gearbox combined with cutting-edge performance.",
    images: ["/assets/generated_images/Hero_BMW_M3_studio_shot_13bf66da.png"],
    features: ["Executive Package", "Carbon Bucket Seats", "Carbon Fiber Exterior Package", "Laser Lights", "M Shadowline Lights", "Extended Shadowline Trim", "Drive Recorder"],
    isFeatured: false,
    isPremium: false,
    location: "San Francisco, CA",
  },
  {
    make: "BMW",
    model: "G80 M3",
    year: 2023,
    price: 109900,
    mileage: 3200,
    transmission: "8-Speed Automatic",
    exteriorColor: "Isle of Man Green",
    interiorColor: "Full Leather Cognac",
    vin: "WBS8M9C05NCJ98765",
    description: "Stunning G80 M3 in rare Isle of Man Green with full luxury specification. Features Driving Assistance Professional Package for highway comfort and Parking Assistance for urban maneuverability. Full leather interior elevates the premium feel. Perfect daily driver with track capability.",
    images: ["/assets/generated_images/Hero_BMW_M3_studio_shot_13bf66da.png"],
    features: ["Executive Package", "Driving Assistance Professional Package", "Parking Assistance Package", "Full Leather Upholstery", "Ventilated Seats", "Extended Shadowline Trim"],
    isFeatured: true,
    isPremium: false,
    location: "Miami, FL",
  },
  {
    make: "BMW",
    model: "G80 M3",
    year: 2024,
    price: 124900,
    mileage: 1100,
    transmission: "8-Speed Automatic",
    exteriorColor: "Brooklyn Grey Metallic",
    interiorColor: "Black Merino Leather",
    vin: "WBS8M9C05RCJ54321",
    description: "Loaded G80 M3 with every desirable option. Carbon bucket seats provide the perfect driving position while laser lights illuminate the road ahead. Extended Shadowline trim creates a menacing blacked-out appearance. This example represents the pinnacle of M3 specification with both performance and comfort features.",
    images: ["/assets/generated_images/Hero_BMW_M3_studio_shot_13bf66da.png"],
    features: ["Executive Package", "Carbon Bucket Seats", "Carbon Fiber Exterior Package", "Laser Lights", "M Shadowline Lights", "Extended Shadowline Trim", "Parking Assistance Package", "Drive Recorder"],
    isFeatured: true,
    isPremium: true,
    location: "Los Angeles, CA",
  },
  {
    make: "Porsche",
    model: "911 Turbo S",
    year: 2023,
    price: 259900,
    mileage: 2100,
    transmission: "8-Speed PDK",
    exteriorColor: "Carrara White",
    interiorColor: "Bordeaux Red Leather",
    vin: "WP0AB2A99PS123789",
    description: "The ultimate daily supercar. 640 hp twin-turbo flat-six with all-wheel drive provides phenomenal performance in any condition. Features every luxury amenity while maintaining the pure Porsche driving experience. Extensively optioned with premium packages.",
    images: ["/assets/generated_images/Porsche_GT3_RS_listing_ebb05973.png"],
    features: ["Sport Chrono Package", "PCCB", "18-Way Adaptive Sport Seats", "Burmester Audio", "Night Vision", "Front Axle Lift"],
    isFeatured: true,
    isPremium: false,
    location: "Beverly Hills, CA",
  },
  {
    make: "BMW",
    model: "M4",
    year: 2023,
    price: 95900,
    mileage: 1500,
    transmission: "8-Speed Automatic",
    exteriorColor: "Isle of Man Green",
    interiorColor: "Black Vernasca Leather",
    vin: "WBS8M9C05NCJ67890",
    description: "Stunning M4 in the rare Isle of Man Green. Perfect blend of performance and daily usability. Features Competition Package for enhanced performance and track capability. Meticulously maintained with all service records.",
    images: ["/assets/generated_images/Hero_BMW_M3_studio_shot_13bf66da.png"],
    features: ["Competition Package", "M Driver's Package", "Carbon Fiber Trim", "Adaptive M Suspension", "Head-Up Display", "Parking Assistance Plus"],
    isFeatured: false,
    isPremium: false,
    location: "Chicago, IL",
  },
];

export async function seedDatabase() {
  try {
    const existingCars = await storage.getAllCars();
    if (existingCars.length > 0) {
      console.log(`Database already has ${existingCars.length} cars, skipping seed`);
      return;
    }

    console.log("Seeding database with sample cars...");
    
    for (const carData of SEED_CARS) {
      try {
        await storage.createCar(carData);
      } catch (error) {
        console.error("Error seeding car:", error);
      }
    }
    
    console.log(`Seeded ${SEED_CARS.length} cars successfully`);
  } catch (error) {
    console.error("Error in seedDatabase:", error);
  }
}
