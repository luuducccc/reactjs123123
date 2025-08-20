import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

const Footer: React.FC = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
    { name: "FAQ", href: "#faq" },
    { name: "Site Map", href: "#sitemap" },
    { name: "Privacy Policy", href: "#privacy" },
    { name: "Terms of Service", href: "#terms" },
  ];

  const categories = [
    { name: "Bedroom", href: "#bedroom" },
    { name: "Living Room", href: "#living-room" },
    { name: "Dining Room", href: "#dining-room" },
    { name: "Home Office", href: "#home-office" },
    { name: "Outdoor", href: "#outdoor" },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-yellow-400 p-2 rounded-lg mr-3">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="text-yellow-600 font-bold text-lg">H</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold">Hudson Furnishings</h3>
                <p className="text-gray-400 text-sm">
                  Premium Furniture Collection
                </p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 text-sm leading-relaxed">
              Transform your home with our carefully curated collection of
              premium furniture. Quality craftsmanship, modern design, and
              exceptional service since 1995.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.name}>
                  <a
                    href={category.href}
                    className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">
                    123 Furniture Boulevard
                  </p>
                  <p className="text-gray-400 text-sm">HA noi, Pro 10001</p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">(555) 123-4567</p>
                  <p className="text-gray-400 text-sm">Mon-Sat: 9AM-8PM</p>
                </div>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-yellow-400 mr-3 flex-shrink-0" />
                <div>
                  <p className="text-gray-400 text-sm">
                    info@hudsonfurnishings.com
                  </p>
                  <p className="text-gray-400 text-sm">
                    support@hudsonfurnishings.com
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <h4 className="text-lg font-semibold mb-4">
            Frequently Asked Questions
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h5 className="text-yellow-400 font-medium mb-2">
                Do you offer delivery?
              </h5>
              <p className="text-gray-400">
                Yes, we offer free delivery within 50 miles for orders over
                $500. Assembly service is available for an additional fee.
              </p>
            </div>
            <div>
              <h5 className="text-yellow-400 font-medium mb-2">
                What's your return policy?
              </h5>
              <p className="text-gray-400">
                We offer a 30-day return policy for unused items in original
                packaging. Custom orders are non-returnable.
              </p>
            </div>
            <div>
              <h5 className="text-yellow-400 font-medium mb-2">
                Do you offer financing?
              </h5>
              <p className="text-gray-400">
                Yes, we offer 0% financing for 12 months on purchases over
                $1,000. Contact us for more details.
              </p>
            </div>
            <div>
              <h5 className="text-yellow-400 font-medium mb-2">
                Can I see items in person?
              </h5>
              <p className="text-gray-400">
                Visit our showroom to see selected items. Please call ahead to
                confirm availability of specific pieces.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Hudson Furnishings. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a
              href="#privacy"
              className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#sitemap"
              className="text-gray-400 hover:text-yellow-400 text-sm transition-colors"
            >
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
