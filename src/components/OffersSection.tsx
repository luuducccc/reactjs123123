import React from "react";
import { Tag, Clock, Gift, Truck } from "lucide-react";

const OffersSection: React.FC = () => {
  const offers = [
    {
      id: 1,
      title: "New Year Sale",
      description: "Up to 40% off on all bedroom furniture",
      discount: "40%",
      code: "NEWYEAR40",
      validUntil: "2024-01-31",
      icon: Tag,
      color: "bg-red-500",
    },
    {
      id: 2,
      title: "Living Room Bundle",
      description: "Buy sofa + coffee table, get 25% off",
      discount: "25%",
      code: "BUNDLE25",
      validUntil: "2024-02-15",
      icon: Gift,
      color: "bg-green-500",
    },
    {
      id: 3,
      title: "Free Delivery",
      description: "Free delivery on orders over $500",
      discount: "FREE",
      code: "FREEDEL",
      validUntil: "Ongoing",
      icon: Truck,
      color: "bg-blue-500",
    },
    {
      id: 4,
      title: "Flash Weekend Deal",
      description: "48-hour special: Extra 15% off outdoor furniture",
      discount: "15%",
      code: "WEEKEND15",
      validUntil: "This Weekend",
      icon: Clock,
      color: "bg-purple-500",
    },
  ];

  return (
    <section id="offers" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Special Offers
          </h2>
          <p className="text-xl text-gray-600 mb-6">
            Don't miss out on these amazing deals!
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer) => {
            const IconComponent = offer.icon;
            return (
              <div
                key={offer.id}
                className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-6 border border-yellow-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${offer.color} p-3 rounded-full text-white`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-bold text-yellow-600">
                      {offer.discount}
                    </span>
                    <p className="text-sm text-gray-600">OFF</p>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {offer.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {offer.description}
                </p>

                <div className="border-t border-yellow-200 pt-4">
                  <div className="bg-yellow-400 text-black text-center py-2 px-3 rounded-lg font-mono font-bold text-sm mb-3">
                    CODE: {offer.code}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Valid until:</span>
                    <span className="font-medium">{offer.validUntil}</span>
                  </div>
                </div>

                <button className="w-full mt-4 bg-gray-900 text-white py-2 px-4 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200">
                  Apply Offer
                </button>
              </div>
            );
          })}
        </div>

        
        <div className="mt-16 bg-gray-900 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">
            Get Exclusive Offers
          </h3>
          <p className="text-gray-300 mb-6">
            Subscribe to our newsletter and never miss a deal!
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-yellow-400 text-black px-6 py-3 rounded-r-lg font-medium hover:bg-yellow-500 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
