import React from "react";
import ProductCard from "./ProductCard";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  images: string[];
  material: string;
  brand: string;
  type: string;
  description: string;
  rating: number;
  reviews: number;
  inStock: boolean;
}

interface ProductSectionProps {
  title: string;
  id: string;
  products: Product[];
  onViewDetails: (product: Product) => void;
}

const ProductSection: React.FC<ProductSectionProps> = ({
  title,
  id,
  products,
  onViewDetails,
}) => {
  return (
    <section id={id} className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
