// src/components/Menucard.jsx

import React from 'react';

const menuItems = [
  {
    name: "Filter Coffee",
    description: "Traditional South Indian filter coffee",
    price: 40,
    category: "Beverages",
    image: "filter-coffee.jpg"
  },
  {
    name: "Lassi",
    description: "Refreshing yogurt drink",
    price: 50,
    category: "Beverages",
    image: "lassi.jpg"
  },
  {
    name: "Masala Chai",
    description: "Spiced Indian tea",
    price: 30,
    category: "Beverages",
    image: "masala-chai.jpg"
  },
  {
    name: "Idly",
    description: "Soft steamed rice cakes served with sambar and chutney",
    price: 50,
    category: "Breakfast",
    image: "idly.jpg"
  },
  {
    name: "Burger",
    description: "Crispy rice crepe filled with spiced potato masala",
    price: 90,
    category: "Breakfast",
    image: "masala-dosa.jpg"
  },
  {
    name: "Plain Dosa",
    description: "Crispy rice and lentil crepe",
    price: 70,
    category: "Breakfast",
    image: "plain-dosa.jpg"
  },
  {
    name: "Gulab Jamun",
    description: "Sweet milk dumplings in sugar syrup",
    price: 50,
    category: "Desserts",
    image: "gulab-jamun.jpg"
  },
  {
    name: "Payasam",
    description: "Traditional South Indian sweet dessert",
    price: 60,
    category: "Desserts",
    image: "payasam.jpg"
  },
  {
    name: "Chapathi",
    description: "Soft whole wheat flatbread served with kurma",
    price: 70,
    category: "Main Course",
    image: "chapathi.jpg"
  },
  {
    name: "Chicken Biryani",
    description: "Aromatic basmati rice cooked with tender chicken and spices",
    price: 160,
    category: "Main Course",
    image: "chicken-biryani.jpg"
  },
  {
    name: "Curd Rice",
    description: "Cooling yogurt rice tempered with mustard seeds",
    price: 70,
    category: "Main Course",
    image: "curd-rice.jpg"
  },
  {
    name: "Meals",
    description: "Traditional South Indian thali with rice, sambar, rasam, and sides",
    price: 120,
    category: "Main Course",
    image: "meals.jpg"
  },
  {
    name: "Mutton Biryani",
    description: "Fragrant basmati rice with succulent mutton pieces",
    price: 180,
    category: "Main Course",
    image: "mutton-biryani.jpg"
  },
  {
    name: "Vegetable Biryani",
    description: "Mixed vegetables cooked with spiced basmati rice",
    price: 140,
    category: "Main Course",
    image: "vegetable-biryani.jpg"
  }
];

const Menucard = () => {
  return (
    <div
      style={{
        padding: '20px',
        maxWidth: '1400px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}
      >
        {menuItems.map((item, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#fff',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
              overflow: 'hidden',
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 0, 0, 0.12)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
            }}
          >
            <img
              src={`/src/assets/${item.image}`}
              alt={item.name}
              style={{
                width: '100%',
                height: '180px',
                objectFit: 'cover',
                display: 'block',
              }}
              onError={(e) => {
                e.target.style.display = 'none';
                // Optional: show fallback text
              }}
            />
            <div style={{ padding: '16px' }}>
              <h3
                style={{
                  fontSize: '1.25rem',
                  margin: '10px 0 8px',
                  color: '#333',
                  fontWeight: '600',
                }}
              >
                {item.name}
              </h3>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: '#666',
                  lineHeight: '1.5',
                  margin: '0 0 12px',
                }}
              >
                {item.description}
              </p>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: '8px',
                }}
              >
                <span
                  style={{
                    fontWeight: 'bold',
                    color: '#d32f2f',
                    fontSize: '1.2rem',
                  }}
                >
                  ₹{item.price}
                </span>
                <span
                  style={{
                    backgroundColor: '#e3f2fd',
                    color: '#1976d2',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                  }}
                >
                  {item.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menucard;