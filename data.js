// SereneStays Resort Data Store

const SERENE_DATA = {
  resortInfo: {
    name: "SereneStays",
    tagline: "Eco-Luxury Rainforest & Ocean Resort",
    location: "Baía das Tartarugas, Costa Rica",
    rating: 4.96,
    reviewsCount: 342,
    checkInTime: "15:00",
    checkOutTime: "11:00"
  },
  
  suites: [
    {
      id: "suite-ocean-front",
      name: "Panoramic Oceanfront Villa",
      category: "ocean",
      tag: "Best Seller",
      pricePerNight: 520,
      maxGuests: 3,
      sizeSqFt: 1100,
      bed: "King Size Plush",
      view: "Direct Pacific Ocean View",
      rating: 4.98,
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "Perched right over the coastal cliff, featuring an expansive private infinity plunge pool, floor-to-ceiling glass walls, and open-air rain showers.",
      amenities: [
        "Private Infinity Plunge Pool",
        "24/7 Butler Service",
        "Organic Farm-to-Table Breakfast Included",
        "Nespresso & Artisanal Tea Bar",
        "High-Speed Starlink Wi-Fi",
        "Dyson Supersonic Care Suite"
      ]
    },
    {
      id: "suite-forest-treehouse",
      name: "Rainforest Canopy Sanctuary",
      category: "forest",
      tag: "Eco Luxury",
      pricePerNight: 430,
      maxGuests: 2,
      sizeSqFt: 850,
      bed: "Emperor Teak Bed",
      view: "Rainforest Canopy & Wildlife",
      rating: 4.95,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "Suspended among ancient trees, offering natural ventilation, outdoor cedar soaking tub, and unfiltered views of toucans and howler monkeys.",
      amenities: [
        "Outdoor Hand-carved Cedar Bath",
        "Daily Sunset Cocktail Hour",
        "Yoga Deck & Mats",
        "Organic Botanical Toiletries",
        "Telescope for Stargazing"
      ]
    },
    {
      id: "suite-penthouse-estate",
      name: "The Royal Horizon Penthouse",
      category: "penthouse",
      tag: "Presidential Suite",
      pricePerNight: 980,
      maxGuests: 6,
      sizeSqFt: 2400,
      bed: "2 Master King Suites",
      view: "360° Ocean & Rainforest Panorama",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "Our crowning jewel atop the resort ridge. Spanning two grand levels with a private helicopter pad access, heated saltwater pool, and private wine cellar.",
      amenities: [
        "Dedicated Private Executive Chef",
        "Private Saltwater Swimming Pool",
        "In-Suite Wine Cellar Tasting",
        "Luxury Airport Helicopter Transfer",
        "Private Beach Cabana"
      ]
    },
    {
      id: "suite-garden-pavilion",
      name: "Zen Botanical Pavilion",
      category: "garden",
      tag: "Peace & Serenity",
      pricePerNight: 360,
      maxGuests: 2,
      sizeSqFt: 780,
      bed: "Custom Natural Latex King",
      view: "Private Koi Pond & Tropical Garden",
      rating: 4.92,
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
      ],
      description: "A peaceful sanctuary surrounded by private lotus gardens, featuring Japanese-inspired minimalist architecture, teak daybeds, and meditation gardens.",
      amenities: [
        "Private Koi Pond & Terrace",
        "Sound Healing & Meditation Kit",
        "Complimentary Spa Pass",
        "Organic Tea Ceremony Set"
      ]
    }
  ],

  addOns: [
    {
      id: "addon-spa",
      name: "Holistic Rainforest Ritual Spa (90 min)",
      category: "Wellness",
      price: 180,
      unit: "per guest",
      description: "Hot volcanic stone massage using local organic cacao butter and deep relaxation aromatherapy."
    },
    {
      id: "addon-chef",
      name: "Private In-Suite Chef Tasting Menu",
      category: "Dining",
      price: 260,
      unit: "per meal",
      description: "5-course fresh seafood & farm-to-table tasting menu paired with sommelier-selected biodynamic wines."
    },
    {
      id: "addon-helicopter",
      name: "Private Airport Helicopter Transfer",
      category: "Transport",
      price: 450,
      unit: "one-way",
      description: "Direct scenic 25-minute flight from San José International Airport straight to SereneStays private helipad."
    },
    {
      id: "addon-yacht",
      name: "Sunset Catamaran & Snorkeling Cruise",
      category: "Adventure",
      price: 220,
      unit: "per couple",
      description: "3-hour private yacht excursion with champagne, fresh ceviche, and swimming with sea turtles."
    }
  ],

  experiences: [
    {
      id: "exp-dining",
      title: "Sol & Mar Oceanfront Dining",
      category: "Culinary",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
      badge: "Michelin Guide Partner",
      description: "Sustainable line-caught seafood and organic rainforest flora served on open-air cliffside decks."
    },
    {
      id: "exp-spa",
      title: "Aura Thermal Spa Sanctuary",
      category: "Wellness",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80",
      badge: "Award-Winning Spa",
      description: "Natural volcanic hot springs, cold plunge pools, and sound bath meditation pavilions."
    },
    {
      id: "exp-nature",
      title: "Guided Night Bio-Luminescence Tour",
      category: "Adventure",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      badge: "Eco Tour",
      description: "Kayak through glowing mangroves under star-lit skies accompanied by marine biologists."
    }
  ],

  testimonials: [
    {
      quote: "SereneStays redefined our concept of luxury. Waking up in the Canopy Treehouse to the sound of the ocean and soft rainforest rain was unforgettable.",
      author: "Elena & Marcus Vance",
      location: "Zürich, Switzerland",
      suiteBooked: "Rainforest Canopy Sanctuary"
    },
    {
      quote: "The seamless direct booking, instant butler service, and private in-suite chef experience made our wedding anniversary pure perfection.",
      author: "David Chen",
      location: "San Francisco, CA",
      suiteBooked: "Royal Horizon Penthouse"
    }
  ]
};
