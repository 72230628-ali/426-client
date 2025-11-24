# MenStyle – React Frontend Clothing Store

MenStyle is a modern, responsive frontend web application built with ReactJS that simulates a real online clothing store for men.  
It focuses on clean design, simple navigation, and a realistic shopping flow: browsing products, selecting sizes, adding them to a cart, and reviewing the cart before checkout.

---

##  Main Features

- **Home Page**
  - Hero section with animated highlight words (Comfort, Confidence, Style, Details).
  - Clear call-to-action buttons to view the collection and learn about MenStyle.
  - “Shop by Category” cards for T-Shirts, Pants, and Shoes.
  - “MenStyle Promise” section showing comfort, quality, and delivery highlights.

- **Products Page**
  - Dynamic product list loaded in the frontend.
  - Filter by category: **All, T-Shirts, Pants, Shoes**.
  - Search bar to filter products by name, type, or category.
  - Size selection per category:
    - T-Shirts: `S, M, L, XL, XXL`
    - Pants: `30–40`
    - Shoes: `40–45`
  - “Add to Cart” button that sends the selected product + size to the cart.

- **Cart Page**
  - Shows all selected products with:
    - Name, category, type, size, unit price, quantity.
  - Quantity `+ / −` buttons with automatic total update.
  - “Remove” button for single items.
  - “Clear Cart” button to empty the entire cart.
  - Cart total is calculated using `Array.reduce`.
  - Cart state is **saved to `localStorage`** so it stays after refresh.

- **About Page**
  - Short brand message and inspirational quote.
  - Value cards for:
    - Comfort
    - Stylish
    - Best Fabrics
    - Fast Delivery

- **Contact Page**
  - MenStyle info bar at the top:
    - 📍 Location: Beirut, Lebanon  
    - 📞 Phone: +961 81 895 441  
    - ✉️ Email: menstyle.store@gmail.com  
    - 🕒 Hours: 10:00 AM – 10:00 PM
  - Contact form with:
    - Name, Email, Message
    - Simple controlled inputs using `useState`
    - Success message after submit

- **Login Page**
  - Simple login form: Email + Password.
  - Client-side validation (no empty fields).
  - On success: shows alert and navigates back to home.

---

## Project Structure (main parts)

  ├─ src/
  │  ├─ components/
  │  │   ├─ Navbar.js
  │  │   └─ Footer.js
  │  ├─ pages/
  │  │   ├─ Home.js
  │  │   ├─ Products.js
  │  │   ├─ About.js
  │  │   ├─ Contact.js
  │  │   ├─ Cart.js
  │  │   └─ Login.js
  │  ├─ asets/
  │  │   ├─ products/
  │  │   │     ├─ White.avif
  │  │   │     ├─ bluepolo.avif
  │  │   │     ├─ jeans1.webp
  │  │   │     ├─ jeans2.jpg
  │  │   │     ├─ shoes1.avif
  │  │   │     └─ shoes2.webp
  │  │   │
  │  │   ├─about.png
  │  │   ├─Contact.png
  │  │   ├─home.avif
  │  │   ├─jeans.png
  │  │   ├─Login.png
  │  │   ├─Shoes.webp
  │  │   └─T-shirt.png
  │  │   
  │  ├─ styles/
  │  │   ├─ Layout.css
  │  │   ├─ Responsive.css
  │  │   ├─ Home.css
  │  │   ├─ Products.css
  │  │   ├─ Contact.css
  │  │   ├─ About.css
  │  │   └─ Cart.css
  │  ├─ App.js
  │  └─ index.js
  ├─ .gitgnore
  ├─ package.json
  ├─ package-lock.json
  └─ README.md
