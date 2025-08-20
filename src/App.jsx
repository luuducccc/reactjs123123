import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ProductFilters from './components/ProductFilters';
import ProductSection from './components/ProductSection';
import ProductModal from './components/ProductModal';
import OffersSection from './components/OffersSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import productsData from './data/products.json';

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

interface Filters {
  category: string;
  type: string;
  priceRange: string;
  material: string;
  brand: string;
}

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    category: 'All',
    type: 'All',
    priceRange: 'All',
    material: 'All',
    brand: 'All'
  });

  
  useEffect(() => {
    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.substring(1);
        const element = document.getElementById(id || '');
        if (element) {
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleFilterChange = (filterType: keyof Filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      category: 'All',
      type: 'All',
      priceRange: 'All',
      material: 'All',
      brand: 'All'
    });
  };

  const filterProducts = (products: Product[], category: string) => {
    return products.filter(product => {
     
      if (filters.category !== 'All' && filters.category !== category) {
        return false;
      }

     
      if (filters.type !== 'All' && product.type !== filters.type) {
        return false;
      }

      
      if (filters.priceRange !== 'All') {
        const price = product.price;
        switch (filters.priceRange) {
          case '$0 - $500':
            if (price > 500) return false;
            break;
          case '$500 - $1000':
            if (price <= 500 || price > 1000) return false;
            break;
          case '$1000 - $1500':
            if (price <= 1000 || price > 1500) return false;
            break;
          case '$1500+':
            if (price <= 1500) return false;
            break;
        }
      }

     
      if (filters.material !== 'All' && product.material !== filters.material) {
        return false;
      }

      
      if (filters.brand !== 'All' && product.brand !== filters.brand) {
        return false;
      }

      return true;
    });
  };

  const allProducts = [
    ...productsData.bedroom,
    ...productsData.livingRoom,
    ...productsData.diningRoom,
    ...productsData.homeOffice,
    ...productsData.outdoor
  ];

  
  const hasActiveFilters = Object.values(filters).some(filter => filter !== 'All');

  return (
    <div className="min-h-screen bg-white">
     
      <Header onMenuToggle={setIsMobileMenuOpen} />

      
      <section className="relative h-screen bg-cover bg-center bg-no-repeat" style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(https://images.pexels.com/photos/1648776/pexels-photo-1648776.jpeg?auto=compress&cs=tinysrgb&w=1920)'
      }}>
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-500/20"></div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
                Transform Your Home
              </h1>
              <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto drop-shadow-md">
                Discover our premium collection of furniture designed to bring comfort, style, and elegance to every room in your home.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#bedroom"
                  className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-medium hover:bg-yellow-500 transition-all duration-300 inline-flex items-center justify-center transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Shop Now
                </a>
                <a
                  href="#offers"
                  className="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-medium hover:bg-white/30 transition-all duration-300 inline-flex items-center justify-center border-2 border-white/30 hover:border-white/50 transform hover:scale-105"
                >
                  View Offers
                </a>
              </div>
            </div>
          </div>
        </div>
        
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      
      <section id="about" className="py-16 bg-gradient-to-br from-yellow-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  About <span className="text-yellow-600">Hudson Furnishings</span>
                </h2>
                <div className="w-24 h-1 bg-yellow-400 rounded mb-6"></div>
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                For over 25 years, Hudson Furnishings has been transforming homes with premium, 
                handcrafted furniture that combines timeless elegance with modern functionality. 
                Our commitment to quality craftsmanship and exceptional design has made us a 
                trusted name in home furnishing.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                From luxurious bedroom sets to sophisticated office furniture, every piece in our 
                collection is carefully selected to meet the highest standards of comfort, durability, 
                and style. We believe your home should reflect your personality while providing the 
                comfort you deserve.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-yellow-100">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">25+</div>
                  <div className="text-sm text-gray-600">Years of Excellence</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-yellow-100">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">10K+</div>
                  <div className="text-sm text-gray-600">Happy Customers</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-yellow-100">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">500+</div>
                  <div className="text-sm text-gray-600">Premium Products</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm border border-yellow-100">
                  <div className="text-3xl font-bold text-yellow-600 mb-2">98%</div>
                  <div className="text-sm text-gray-600">Satisfaction Rate</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a
                  href="#contact"
                  className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-yellow-500 transition-all duration-300 inline-flex items-center justify-center transform hover:scale-105 shadow-md hover:shadow-lg"
                >
                  Visit Our Showroom
                </a>
                <a
                  href="#offers"
                  className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-all duration-300 inline-flex items-center justify-center border-2 border-gray-200 hover:border-yellow-400 transform hover:scale-105"
                >
                  View Special Offers
                </a>
              </div>
            </div>

            
            <div className="relative">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Beautiful modern living room with Hudson Furnishings"
                  className="w-full h-96 lg:h-[500px] object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              
              <div className="absolute -top-6 -right-6 bg-yellow-400 text-black p-4 rounded-full shadow-lg">
                <div className="text-center">
                  <div className="text-lg font-bold">FREE</div>
                  <div className="text-xs">Delivery</div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-lg shadow-lg border border-yellow-100">
                <div className="flex items-center space-x-2">
                  <div className="flex">
                    {Array.from({ length: 5 }, (_, i) => (
                      <span key={i} className="text-yellow-400 text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">4.9/5 Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />
      </div>

     
      {hasActiveFilters && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Filtered Results</h2>
              <div className="w-24 h-1 bg-yellow-400 mx-auto rounded"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allProducts
                .filter(product => {
                  
                  let productCategory = '';
                  if (productsData.bedroom.includes(product as any)) productCategory = 'Bedroom';
                  else if (productsData.livingRoom.includes(product as any)) productCategory = 'Living Room';
                  else if (productsData.diningRoom.includes(product as any)) productCategory = 'Dining Room';
                  else if (productsData.homeOffice.includes(product as any)) productCategory = 'Home Office';
                  else if (productsData.outdoor.includes(product as any)) productCategory = 'Outdoor';
                  
                  return filterProducts([product], productCategory).length > 0;
                })
                .map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                  >
                    <div className="relative overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        {product.inStock ? (
                          <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            In Stock
                          </span>
                        ) : (
                          <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            Out of Stock
                          </span>
                        )}
                      </div>
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                        <button
                          onClick={() => handleViewDetails(product)}
                          className="bg-yellow-400 text-black px-4 py-2 rounded-lg font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center space-x-2 hover:bg-yellow-500"
                        >
                          <span>View Details</span>
                        </button>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
                        <p className="text-sm text-gray-600">{product.brand}</p>
                      </div>

                      <div className="flex items-center mb-2">
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: 5 }, (_, i) => (
                            <span
                              key={i}
                              className={`text-sm ${
                                i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">
                          {product.rating} ({product.reviews} reviews)
                        </span>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <span className="text-2xl font-bold text-gray-900">${product.price.toLocaleString()}</span>
                        </div>
                        <div className="text-sm text-gray-600">
                          <span className="bg-gray-100 px-2 py-1 rounded">{product.material}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleViewDetails(product)}
                        className="w-full bg-yellow-400 text-black py-2 px-4 rounded-lg font-medium hover:bg-yellow-500 transition-colors duration-200"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>
      )}

    
      {!hasActiveFilters && (
        <>
          <ProductSection
            title="Bedroom Collection"
            id="bedroom"
            products={filterProducts(productsData.bedroom, 'Bedroom')}
            onViewDetails={handleViewDetails}
          />

          <ProductSection
            title="Living Room Collection"
            id="living-room"
            products={filterProducts(productsData.livingRoom, 'Living Room')}
            onViewDetails={handleViewDetails}
          />

          <ProductSection
            title="Dining Room Collection"
            id="dining-room"
            products={filterProducts(productsData.diningRoom, 'Dining Room')}
            onViewDetails={handleViewDetails}
          />

          <ProductSection
            title="Home Office Collection"
            id="home-office"
            products={filterProducts(productsData.homeOffice, 'Home Office')}
            onViewDetails={handleViewDetails}
          />

          <ProductSection
            title="Outdoor Collection"
            id="outdoor"
            products={filterProducts(productsData.outdoor, 'Outdoor')}
            onViewDetails={handleViewDetails}
          />
        </>
      )}

      {/* Offers Section */}
      <OffersSection />

      {/* FAQ Section */}
      <FAQSection />

      {/* Footer */}
      <Footer />

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

export default App;