# LaptopHub – Laptop E-Commerce Application

LaptopHub is a responsive laptop e-commerce frontend built using React. Users can explore laptops, view product details and ratings, add products to their shopping cart, and manage quantities with dynamic price calculations.

## Features

- Responsive navigation and homepage
- Laptop categories and product listings
- Dynamic star ratings
- Add products to the shopping cart
- Quantity selection from 1 to 10 and custom quantities using the 10+ option
- Stock availability validation with a maximum quantity of 500 units per product
- Automatic product total and grand total calculation
- Automatic 3% discount calculation
- Checkout button validation for unavailable stock and empty carts
- Shared application state using React Context API
- Indian Rupee (INR) currency formatting
- Responsive design for desktop, tablet, and mobile devices

## Tech Stack

- React.js
- JavaScript (ES6+)
- HTML5 and CSS3
- React Router DOM
- React Context API
- Font Awesome
- JSON (local product data)
- Vite

## Project Structure

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Banner.jsx
│   ├── Category.jsx
│   ├── Products.jsx
│   ├── Offers.jsx
│   ├── Cart.jsx
│   ├── CartProducts.jsx
│   ├── Context.jsx
│   ├── Template.jsx
│   └── Footer.jsx
├── data/
│   └── data.json
├── App.jsx
└── App.css
```

## Installation and Setup

1. Open the project folder in a terminal.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL displayed in the terminal.

## Production Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Application Routes

| Route | Description |
| --- | --- |
| `/` | Homepage with laptop categories, products, and offers |
| `/cart` | Shopping cart and order summary |

## Cart Functionality

The shopping cart uses React Context API to share cart data across components. Product quantities can be updated dynamically, and the application recalculates the total price and discount automatically.

- Product Total = Unit Price × Quantity
- Discount = Total Price × 3%
- Grand Total = Total Price − Discount

When a quantity exceeds 500 units, the product is marked as unavailable and checkout is disabled.

## Future Enhancements

- Product search and advanced filtering
- User authentication
- Persistent shopping cart
- Backend API and database integration
- Real-time inventory management
- Payment gateway integration
- Order history and tracking

## Project Status

This is a frontend e-commerce application using local JSON product data. Checkout validation is implemented in the cart design; actual payment processing and order placement are not implemented.


## Author

**Ciril Arockiaraj S**

- LinkedIn: [ciril-arockiaraj-s](https://www.linkedin.com/in/ciril-arockiaraj-s/)
- GitHub: [cirilarockiaraj](https://github.com/cirilarockiaraj)

---