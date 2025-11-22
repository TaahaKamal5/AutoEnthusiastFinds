import { type Car, type InsertCar } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllCars(filters?: {
    make?: string;
    model?: string;
    yearMin?: number;
    yearMax?: number;
    priceMin?: number;
    priceMax?: number;
    mileageMax?: number;
    transmission?: string;
    features?: string[];
    search?: string;
  }): Promise<Car[]>;
  getCarById(id: string): Promise<Car | undefined>;
  createCar(car: InsertCar): Promise<Car>;
  updateCar(id: string, car: Partial<InsertCar>): Promise<Car | undefined>;
  deleteCar(id: string): Promise<boolean>;
  getAllMakes(): Promise<string[]>;
  getModelsByMake(make: string): Promise<string[]>;
}

export class MemStorage implements IStorage {
  private cars: Map<string, Car>;

  constructor() {
    this.cars = new Map();
  }

  async getAllCars(filters?: {
    make?: string;
    model?: string;
    yearMin?: number;
    yearMax?: number;
    priceMin?: number;
    priceMax?: number;
    mileageMax?: number;
    transmission?: string;
    features?: string[];
    search?: string;
  }): Promise<Car[]> {
    let cars = Array.from(this.cars.values());

    if (filters) {
      if (filters.make && filters.make !== "All Makes") {
        cars = cars.filter(car => car.make === filters.make);
      }
      if (filters.model && filters.model !== "All Models") {
        cars = cars.filter(car => car.model === filters.model);
      }
      if (filters.yearMin !== undefined) {
        cars = cars.filter(car => car.year >= filters.yearMin!);
      }
      if (filters.yearMax !== undefined) {
        cars = cars.filter(car => car.year <= filters.yearMax!);
      }
      if (filters.priceMin !== undefined) {
        cars = cars.filter(car => car.price >= filters.priceMin!);
      }
      if (filters.priceMax !== undefined) {
        cars = cars.filter(car => car.price <= filters.priceMax!);
      }
      if (filters.mileageMax !== undefined) {
        cars = cars.filter(car => car.mileage <= filters.mileageMax!);
      }
      if (filters.transmission && filters.transmission !== "Any") {
        cars = cars.filter(car => car.transmission.includes(filters.transmission!));
      }
      if (filters.features && filters.features.length > 0) {
        cars = cars.filter(car =>
          filters.features!.every(feature => car.features.includes(feature))
        );
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        cars = cars.filter(car =>
          car.make.toLowerCase().includes(searchLower) ||
          car.model.toLowerCase().includes(searchLower) ||
          car.features.some(f => f.toLowerCase().includes(searchLower)) ||
          car.description.toLowerCase().includes(searchLower)
        );
      }
    }

    return cars;
  }

  async getCarById(id: string): Promise<Car | undefined> {
    return this.cars.get(id);
  }

  async createCar(insertCar: InsertCar): Promise<Car> {
    const id = randomUUID();
    const car: Car = {
      ...insertCar,
      id,
      isFeatured: insertCar.isFeatured ?? false,
      isPremium: insertCar.isPremium ?? false,
    };
    this.cars.set(id, car);
    return car;
  }

  async updateCar(id: string, updates: Partial<InsertCar>): Promise<Car | undefined> {
    const car = this.cars.get(id);
    if (!car) return undefined;

    const updated: Car = { ...car, ...updates };
    this.cars.set(id, updated);
    return updated;
  }

  async deleteCar(id: string): Promise<boolean> {
    return this.cars.delete(id);
  }

  async getAllMakes(): Promise<string[]> {
    const makes = new Set<string>();
    const allCars = Array.from(this.cars.values());
    for (const car of allCars) {
      makes.add(car.make);
    }
    return Array.from(makes).sort();
  }

  async getModelsByMake(make: string): Promise<string[]> {
    const models = new Set<string>();
    const allCars = Array.from(this.cars.values());
    for (const car of allCars) {
      if (car.make === make) {
        models.add(car.model);
      }
    }
    return Array.from(models).sort();
  }
}

export const storage = new MemStorage();
