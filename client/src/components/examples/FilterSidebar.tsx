import { useState } from "react";
import FilterSidebar, { FilterState } from '../FilterSidebar';

const initialFilters: FilterState = {
  make: "All Makes",
  model: "All Models",
  yearRange: [2015, 2024],
  priceRange: [50000, 500000],
  mileageMax: 50000,
  transmission: "Any",
  features: [],
};

export default function FilterSidebarExample() {
  const [filters, setFilters] = useState(initialFilters);

  return (
    <div className="h-screen">
      <FilterSidebar
        filters={filters}
        onFilterChange={setFilters}
        onClearFilters={() => setFilters(initialFilters)}
      />
    </div>
  );
}
