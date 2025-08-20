import React, { useState, useEffect } from "react";
import { Menu, X, MapPin, Clock, Users } from "lucide-react";

interface HeaderProps {
  onMenuToggle: (isOpen: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [visitorCount, setVisitorCount] = useState(1247);
  const [location, setLocation] = useState("Loading location...");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setLocation(`${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°W`);
        },
        () => {
          setLocation("Ha Noi, NY");
        }
      );
    } else {
      setLocation("Location not available");
    }

    const visitorTimer = setInterval(() => {
      setVisitorCount((prev) => prev + Math.floor(Math.random() * 3));
    }, 30000);

    return () => {
      clearInterval(timer);
      clearInterval(visitorTimer);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    onMenuToggle(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="bg-yellow-400 text-black px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{currentTime.toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{visitorCount.toLocaleString()} visitors today</span>
            </div>
          </div>
          <div className="flex items-center space-x-1 overflow-hidden">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <div className="ticker-container">
              <span className="ticker-text">
                {location} • Free delivery within 50 miles • New arrivals weekly
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="bg-yellow-400 p-2 rounded-lg mr-3">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <span className="text-yellow-600 font-bold text-lg">H</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Hudson Furnishings
              </h1>
              <p className="text-sm text-gray-600">
                Premium Furniture Collection
              </p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            {[
              "BEDROOM",
              "LIVING ROOM",
              "DINING ROOM",
              "HOME OFFICE",
              "OUTDOOR",
            ].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-gray-700 hover:text-yellow-600 font-medium transition-colors duration-200 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="space-y-2">
              {[
                "BEDROOM",
                "LIVING ROOM",
                "DINING ROOM",
                "HOME OFFICE",
                "OUTDOOR",
              ].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="block px-4 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 transition-colors duration-200"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
