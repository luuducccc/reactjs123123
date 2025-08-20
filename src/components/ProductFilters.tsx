import React from "react";
import { Filter, ChevronDown } from "lucide-react";

interface Filters {
  category: string;
  type: string;
  priceRange: string;
  material: string;
  brand: string;
}

interface ProductFiltersProps {
  filters: Filters;
  onFilterChange: (filterType: keyof Filters, value: string) => void;
  onClearFilters: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
}) => {
  const categories = [
    "All",
    "Bedroom",
    "Living Room",
    "Dining Room",
    "Home Office",
    "Outdoor",
  ];
  const types = [
    "All",
    "Bed",
    "Chair",
    "Table",
    "Sofa",
    "Desk",
    "Storage",
    "Nightstand",
    "Dining Set",
    "Umbrella",
  ];
  const priceRanges = [
    "All",
    "$0 - $500",
    "$500 - $1000",
    "$1000 - $1500",
    "$1500+",
  ];
  const materials = [
    "All",
    "Oak Wood",
    "Walnut",
    "Pine Wood",
    "Leather",
    "Tempered Glass",
    "Mahogany",
    "Fabric",
    "Mesh & Leather",
    "Teak Wood",
    "Aluminum",
  ];
  const brands = [
    "All",
    "Hudson Premium",
    "Hudson Modern",
    "Hudson Classic",
    "Hudson Luxury",
    "Hudson Comfort",
    "Hudson Professional",
    "Hudson Ergonomic",
    "Hudson Storage",
    "Hudson Outdoor",
  ];

  const FilterDropdown: React.FC<{
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
  }> = ({ label, value, options, onChange }) => (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 text-sm hover:border-yellow-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-200 transition-colors"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
      <label className="absolute -top-2 left-2 bg-white px-1 text-xs text-gray-600">
        {label}
      </label>
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <Filter className="w-5 h-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">
            Filter Products
          </h3>
        </div>
        <button
          onClick={onClearFilters}
          className="text-sm text-yellow-600 hover:text-yellow-700 underline transition-colors"
        >
          Clear All
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <FilterDropdown
          label="Category"
          value={filters.category}
          options={categories}
          onChange={(value) => onFilterChange("category", value)}
        />
        <FilterDropdown
          label="Type"
          value={filters.type}
          options={types}
          onChange={(value) => onFilterChange("type", value)}
        />
        <FilterDropdown
          label="Price Range"
          value={filters.priceRange}
          options={priceRanges}
          onChange={(value) => onFilterChange("priceRange", value)}
        />
        <FilterDropdown
          label="Material"
          value={filters.material}
          options={materials}
          onChange={(value) => onFilterChange("material", value)}
        />
        <FilterDropdown
          label="Brand"
          value={filters.brand}
          options={brands}
          onChange={(value) => onFilterChange("brand", value)}
        />
      </div>
    </div>
  );
};

export default ProductFilters;
