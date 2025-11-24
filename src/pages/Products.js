import React, { useState, useEffect } from "react";
import "../styles/Products.css";

import white from "../asets/products/White.avif";
import bluepolo from "../asets/products/bluepolo.avif";
import jeans1 from "../asets/products/jeans1.webp";
import jeans2 from "../asets/products/jeans2.jpg";
import shoes1 from "../asets/products/shoes1.avif";
import shoes2 from "../asets/products/shoes2.webp";

const initialProducts = [
  {
    id: 1,
    name: "Basic White T-Shirt",
    category: "T-Shirts",
    type: "Basic",
    price: 10,
    image:
      white,
  },
  {
    id: 2,
    name: "Blue Polo Shirt",
    category: "T-Shirts",
    type: "Polo",
    price: 18,
    image:
      bluepolo,
  },
  {
    id: 3,
    name: "Dark Slim Jeans",
    category: "Pants",
    type: "Slim",
    price: 25,
    image:
      jeans2,
  },
  {
    id: 4,
    name: "Regular Fit Pants",
    category: "Pants",
    type: "Regular",
    price: 22,
    image:
      jeans1,
  },
  {
    id: 5,
    name: "Casual Sneakers",
    category: "Shoes",
    type: "Casual",
    price: 30,
    image:
      shoes1,
  },
  {
    id: 6,
    name: "Sport Running Shoes",
    category: "Shoes",
    type: "Sport",
    price: 32,
    image:
      shoes2,
  },
];

const categories = ["All", "T-Shirts", "Pants", "Shoes"];

const sizeOptions = {
  "T-Shirts": ["S", "M", "L", "XL", "XXL"],
  Pants: ["30", "31", "32", "33", "34", "36", "38", "40"],
  Shoes: ["40", "41", "42", "43", "44", "45"],
};

function Products({ onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState({});
  const [searchTerm, setSearchTerm] = useState("");  

  useEffect(() => {
    setTimeout(() => {
      setProducts(initialProducts);
    }, 500);
  }, []);

  const handleSizeChange = (id, size) => {
    setSelectedSizes((prev) => ({
      ...prev,
      [id]: size,
    }));
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const searchText =
      (product.name + " " + product.type + " " + product.category).toLowerCase();

    const matchesSearch = searchText.includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  const handleAddClick = (product) => {
    const defaultSize = sizeOptions[product.category]?.[0] || "M";
    const size = selectedSizes[product.id] || defaultSize;

    if (onAddToCart) {
      onAddToCart({ ...product, size });
    }
  };

  return (
    <section className="products">
      <div className="products-header">
        <h2>Products</h2>

        {/*SEARCH BAR */}
        <input
          type="text"
          placeholder="Search products..."
          onChange={handleSearch}
          className="products-search"
        />

        <p>Choose category and add to your MenStyle cart.</p>
      </div>

      <div className="products-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={
              cat === activeCategory
                ? "filter-btn filter-btn-active"
                : "filter-btn"
            }
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <p className="products-empty">No products found.</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image-wrapper">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-body">
                <h3>{product.name}</h3>
                <p className="product-category">
                  {product.category} · {product.type}
                </p>
                <p className="product-price">${product.price}</p>

                <div className="product-size-row">
                  <label htmlFor={`size-${product.id}`}>Size:</label>
                  <select
                    id={`size-${product.id}`}
                    value={
                      selectedSizes[product.id] ||
                      sizeOptions[product.category]?.[0]
                    }
                    onChange={(e) =>
                      handleSizeChange(product.id, e.target.value)
                    }
                  >
                    {sizeOptions[product.category].map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  className="btn-primary product-btn"
                  onClick={() => handleAddClick(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
export default Products;