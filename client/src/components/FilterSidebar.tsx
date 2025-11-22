import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { X } from "lucide-react";

export interface FilterState {
  make: string;
  model: string;
  yearRange: [number, number];
  priceRange: [number, number];
  mileageMax: number;
  transmission: string;
  features: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  isMobile?: boolean;
  onClose?: () => void;
}

const MAKES = ["All Makes", "BMW", "Porsche", "Mercedes-AMG", "Lamborghini", "Audi", "McLaren"];
const BMW_MODELS = ["All Models", "G80 M3", "M4", "M5", "M8"];
const PORSCHE_MODELS = ["All Models", "911 GT3 RS", "911 Turbo S", "Cayman GT4"];
const BMW_M3_ENTHUSIAST_OPTIONS = [
  "Executive Package",
  "Driving Assistance Professional Package",
  "Parking Assistance Package",
  "Carbon Fiber Exterior Package",
  "Laser Lights",
  "Carbon Bucket Seats",
  "Full Leather Upholstery",
  "Ventilated Seats",
  "Drive Recorder",
  "M Shadowline Lights",
  "Extended Shadowline Trim"
];

export default function FilterSidebar({ filters, onFilterChange, onClearFilters, isMobile, onClose }: FilterSidebarProps) {
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const models = localFilters.make === "BMW" ? BMW_MODELS : localFilters.make === "Porsche" ? PORSCHE_MODELS : ["All Models"];
  const showEnthusiastOptions = localFilters.make === "BMW" && localFilters.model === "G80 M3";

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    const updated = { ...localFilters, [key]: value };
    setLocalFilters(updated);
  };

  const handleApply = () => {
    onFilterChange(localFilters);
    console.log("Filters applied:", localFilters);
    onClose?.();
  };

  const handleClear = () => {
    onClearFilters();
    setLocalFilters(filters);
    console.log("Filters cleared");
  };

  const toggleFeature = (feature: string) => {
    const updated = localFilters.features.includes(feature)
      ? localFilters.features.filter(f => f !== feature)
      : [...localFilters.features, feature];
    updateFilter("features", updated);
  };

  return (
    <div className="bg-background h-full flex flex-col">
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        {isMobile && (
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-heading font-semibold">Filters</h2>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-filters">
              <X className="h-5 w-5" />
            </Button>
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="make" className="text-sm font-heading font-semibold uppercase text-muted-foreground">Make</Label>
          <Select value={localFilters.make} onValueChange={(v) => updateFilter("make", v)}>
            <SelectTrigger id="make" data-testid="select-make">
              <SelectValue placeholder="Select make" />
            </SelectTrigger>
            <SelectContent>
              {MAKES.map(make => (
                <SelectItem key={make} value={make}>{make}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="model" className="text-sm font-heading font-semibold uppercase text-muted-foreground">Model</Label>
          <Select value={localFilters.model} onValueChange={(v) => updateFilter("model", v)} disabled={localFilters.make === "All Makes"}>
            <SelectTrigger id="model" data-testid="select-model">
              <SelectValue placeholder="Select model" />
            </SelectTrigger>
            <SelectContent>
              {models.map(model => (
                <SelectItem key={model} value={model}>{model}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        <div className="space-y-3">
          <Label className="text-sm font-heading font-semibold uppercase text-muted-foreground">Year Range</Label>
          <div className="px-2">
            <Slider
              value={localFilters.yearRange}
              onValueChange={(v) => updateFilter("yearRange", v as [number, number])}
              min={2015}
              max={2024}
              step={1}
              data-testid="slider-year"
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{localFilters.yearRange[0]}</span>
            <span>{localFilters.yearRange[1]}</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-heading font-semibold uppercase text-muted-foreground">Price Range</Label>
          <div className="px-2">
            <Slider
              value={localFilters.priceRange}
              onValueChange={(v) => updateFilter("priceRange", v as [number, number])}
              min={50000}
              max={500000}
              step={10000}
              data-testid="slider-price"
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${(localFilters.priceRange[0] / 1000).toFixed(0)}k</span>
            <span>${(localFilters.priceRange[1] / 1000).toFixed(0)}k</span>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-heading font-semibold uppercase text-muted-foreground">Max Mileage</Label>
          <div className="px-2">
            <Slider
              value={[localFilters.mileageMax]}
              onValueChange={(v) => updateFilter("mileageMax", v[0])}
              min={0}
              max={100000}
              step={5000}
              data-testid="slider-mileage"
            />
          </div>
          <div className="text-sm text-muted-foreground text-right">
            {localFilters.mileageMax.toLocaleString()} miles
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <Label htmlFor="transmission" className="text-sm font-heading font-semibold uppercase text-muted-foreground">Transmission</Label>
          <Select value={localFilters.transmission} onValueChange={(v) => updateFilter("transmission", v)}>
            <SelectTrigger id="transmission" data-testid="select-transmission">
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Any">Any</SelectItem>
              <SelectItem value="Manual">Manual</SelectItem>
              <SelectItem value="Automatic">Automatic</SelectItem>
              <SelectItem value="DCT">DCT</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {showEnthusiastOptions && (
          <>
            <Separator />
            <div className="space-y-3">
              <Label className="text-sm font-heading font-semibold uppercase text-muted-foreground">Enthusiast Options</Label>
              <div className="max-h-[300px] overflow-y-auto space-y-2">
                {BMW_M3_ENTHUSIAST_OPTIONS.map(feature => (
                  <div key={feature} className="flex items-center gap-2">
                    <Checkbox
                      id={feature}
                      checked={localFilters.features.includes(feature)}
                      onCheckedChange={() => toggleFeature(feature)}
                      data-testid={`checkbox-${feature.toLowerCase().replace(/\s/g, '-')}`}
                    />
                    <Label htmlFor={feature} className="text-sm cursor-pointer leading-tight">{feature}</Label>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      <div className="p-6 border-t space-y-2">
        <Button onClick={handleApply} className="w-full" data-testid="button-apply-filters">
          Apply Filters
        </Button>
        <Button onClick={handleClear} variant="outline" className="w-full" data-testid="button-clear-filters">
          Clear Filters
        </Button>
      </div>
    </div>
  );
}
