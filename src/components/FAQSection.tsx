import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: string;
}

const FAQSection: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const faqData: FAQItem[] = [
    {
      id: 1,
      question: "Do you offer free delivery?",
      answer:
        "Yes, we offer free delivery within 50 miles for orders over $500. For orders under $500, a delivery fee of $75 applies. We also provide white-glove delivery service which includes setup and assembly for an additional fee.",
      category: "Delivery",
    },
    {
      id: 2,
      question: "What is your return policy?",
      answer:
        "We offer a 30-day return policy for unused items in original packaging. Custom orders and personalized items are non-returnable. Return shipping costs are the responsibility of the customer unless the item was damaged or defective upon arrival.",
      category: "Returns",
    },
    {
      id: 3,
      question: "Do you provide assembly services?",
      answer:
        "Yes, we offer professional assembly services for an additional fee. Our certified technicians can assemble your furniture at the time of delivery. Assembly fees vary by product complexity, typically ranging from $50-$200 per item.",
      category: "Services",
    },
    {
      id: 4,
      question: "What financing options are available?",
      answer:
        "We offer 0% financing for 12 months on purchases over $1,000 with approved credit. We also have 24 and 36-month financing options available. Apply online or in-store for instant approval decisions.",
      category: "Payment",
    },
    {
      id: 5,
      question: "Can I see furniture in person before buying?",
      answer:
        "Absolutely! Visit our 15,000 sq ft showroom to see selected items from each collection. While we don't stock every item, we display representative pieces from each line. Call ahead to confirm availability of specific pieces you'd like to see.",
      category: "Showroom",
    },
    {
      id: 6,
      question: "How long does delivery typically take?",
      answer:
        "In-stock items typically deliver within 1-2 weeks. Custom orders and special finishes may take 6-12 weeks depending on the manufacturer. We'll provide an estimated delivery date at the time of purchase and keep you updated throughout the process.",
      category: "Delivery",
    },
    {
      id: 7,
      question: "Do you offer warranties on your furniture?",
      answer:
        "Yes, all our furniture comes with manufacturer warranties ranging from 1-10 years depending on the item and brand. We also offer extended warranty options for additional peace of mind. Warranty details are provided with each purchase.",
      category: "Warranty",
    },
    {
      id: 8,
      question: "Can I cancel or modify my order?",
      answer:
        "Orders can be cancelled or modified within 24 hours of placement if the item hasn't entered production. Custom orders cannot be cancelled once production begins. Contact our customer service team immediately if you need to make changes.",
      category: "Orders",
    },
    {
      id: 9,
      question: "Do you offer interior design consultation?",
      answer:
        "Yes, we have certified interior designers on staff who can help you create the perfect look for your space. Consultations are complimentary with furniture purchases over $2,000, or available for $150 per hour for design-only services.",
      category: "Services",
    },
    {
      id: 10,
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, MasterCard, American Express, Discover), cash, checks, and our financing options. For large purchases, we can also arrange wire transfers or certified checks.",
      category: "Payment",
    },
    {
      id: 11,
      question: "How do I care for my furniture?",
      answer:
        "Each piece comes with specific care instructions. Generally, dust regularly with a soft cloth, avoid direct sunlight, and use coasters for drinks. For leather furniture, condition every 6-12 months. We also offer professional cleaning and maintenance services.",
      category: "Care",
    },
    {
      id: 12,
      question: "Do you have a price matching policy?",
      answer:
        "Yes, we'll match any competitor's advertised price on identical items within 30 days of purchase. The item must be in stock at the competitor and available for immediate delivery. Some exclusions apply for clearance and special promotional pricing.",
      category: "Pricing",
    },
  ];

  const categories = [
    "All",
    "Delivery",
    "Returns",
    "Services",
    "Payment",
    "Showroom",
    "Warranty",
    "Orders",
    "Care",
    "Pricing",
  ];

  const filteredFAQs =
    activeCategory === "All"
      ? faqData
      : faqData.filter((faq) => faq.category === activeCategory);

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isOpen = (id: number) => openItems.includes(id);

  return (
    <section id="faq" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <HelpCircle className="w-8 h-8 text-yellow-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="text-xl text-gray-600 mb-6">
            Find answers to common questions about our products, services, and
            policies
          </p>
          <div className="w-24 h-1 bg-yellow-400 mx-auto rounded"></div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-yellow-400 text-black shadow-md"
                    : "bg-white text-gray-600 hover:bg-yellow-50 hover:text-yellow-700 border border-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center">
                    <span className="bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-1 rounded-full mr-3">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="flex-shrink-0">
                    {isOpen(faq.id) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                </button>

                {isOpen(faq.id) && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-100 pt-4">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our customer service team is here to help you find the perfect
              furniture for your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:555-123-4567"
                className="bg-yellow-400 text-black px-6 py-3 rounded-lg font-medium hover:bg-yellow-500 transition-colors duration-200 inline-flex items-center justify-center"
              >
                Call Us: (555) 123-4567
              </a>
              <a
                href="mailto:info@hudsonfurnishings.com"
                className="bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors duration-200 inline-flex items-center justify-center"
              >
                Email Support
              </a>
              <a
                href="#contact"
                className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200 inline-flex items-center justify-center border-2 border-gray-200 hover:border-yellow-400"
              >
                Visit Showroom
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
