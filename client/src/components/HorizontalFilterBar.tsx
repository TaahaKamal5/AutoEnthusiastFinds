import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { FilterState } from "./FilterSidebar";

interface HorizontalFilterBarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  onClearFilters: () => void;
  onOpenAdvanced?: () => void;
  onSearch?: (query: string) => void;
}

const YEARS = Array.from({ length: 10 }, (_, i) => 2024 - i);

export default function HorizontalFilterBar({
  filters,
  onFilterChange,
  onClearFilters,
  onOpenAdvanced,
  onSearch,
}: HorizontalFilterBarProps) {
  const { data: makes = [] } = useQuery<string[]>({
    queryKey: ["/api/makes"],
  });

  const { data: models = [] } = useQuery<string[]>({
    queryKey: ["/api/models", filters.make],
    queryFn: async () => {
      if (!filters.make || filters.make === "All Makes") return [];
      const response = await fetch(`/api/models/${encodeURIComponent(filters.make)}`);
      if (!response.ok) throw new Error("Failed to fetch models");
      return response.json();
    },
    enabled: !!filters.make && filters.make !== "All Makes",
  });

  const allMakes = ["All Makes", ...makes];
  const allModels = ["All Models", ...models];

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    onSearch?.(query);
  };

  return (
    <div className="bg-card border-b sticky top-[72px] z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-4">
        <form onSubmit={handleSearch} className="mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              name="search"
              placeholder="Search by make, model, or keywords..."
              className="pl-10"
              data-testid="input-filter-search"
            />
          </div>
        </form>

        <div className="flex flex-wrap gap-3">
          <Select value={filters.make} onValueChange={(v) => onFilterChange("make", v)}>
            <SelectTrigger className="w-[180px]" data-testid="select-filter-make">
              <SelectValue placeholder="Make" />
            </SelectTrigger>
            <SelectContent>
              {allMakes.map(make => (
                <SelectItem key={make} value={make}>{make}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.model}
            onValueChange={(v) => onFilterChange("model", v)}
            disabled={filters.make === "All Makes"}
          >
            <SelectTrigger className="w-[180px]" data-testid="select-filter-model">
              <SelectValue placeholder="Model" />
            </SelectTrigger>
            <SelectContent>
              {allModels.map(model => (
                <SelectItem key={model} value={model}>{model}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.yearRange[0].toString()}
            onValueChange={(v) => onFilterChange("yearRange", [parseInt(v), filters.yearRange[1]])}
          >
            <SelectTrigger className="w-[140px]" data-testid="select-filter-year-min">
              <SelectValue placeholder="Min Year" />
            </SelectTrigger>
            <SelectContent>
              {YEARS.map(year => (
                <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={filters.yearRange[1].toString()}
            onValueChange={(v) => onFilterChange("yearRange", [filters.yearRange[0], parseInt(v)])}
          >
            <SelectTrigger className="w-[140px]" data-testid="select-filter-year-max">
              <SelectValue placeholder="Max Year" />
            </SelectTrigger>
            <SelectContent>
              {YEARS.map(year => (
                <SelectItem key={year} value={year.toString()}>{year}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.transmission} onValueChange={(v) => onFilterChange("transmission", v)}>
            <SelectTrigger className="w-[160px]" data-testid="select-filter-transmission">
              <SelectValue placeholder="Transmission" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Any">Any</SelectItem>
              <SelectItem value="Manual">Manual</SelectItem>
              <SelectItem value="Automatic">Automatic</SelectItem>
              <SelectItem value="DCT">DCT</SelectItem>
              <SelectItem value="PDK">PDK</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex gap-2 ml-auto">
            {onOpenAdvanced && (
              <Button variant="outline" onClick={onOpenAdvanced} className="gap-2" data-testid="button-advanced-filters">
                <SlidersHorizontal className="h-4 w-4" />
                Advanced
              </Button>
            )}
            <Button variant="outline" onClick={onClearFilters} data-testid="button-clear-all-filters">
              Clear All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
