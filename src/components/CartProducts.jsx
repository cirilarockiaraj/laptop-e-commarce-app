import React, { useContext, useState } from "react";
import Header from "./Header";
import Cart from "./Cart";
import Context from "./Context";

const CartProducts = () => {
  const { data, cart } = useContext(Context);
  const [quantities, setQuantities] = useState({});

  // Get unique cart products
  const cartProducts = [...new Set(cart)]
    .map((id) => data.products.find((d) => d.id === id))
    .filter(Boolean);

  // Update product quantity
  const updateQuantity = (id, quantity) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: quantity,
    }));
  };

  // Calculate total price
  const fullTotal = cartProducts.reduce((total, product) => {
    return total + product.price * (quantities[product.id] ?? 1);
  }, 0);

  // Calculate discount and grand total
  const discount = (fullTotal * 3) / 100;
  const grandTotal = fullTotal - discount;

  // Check stock availability
  const isCheckoutDisabled =
    cartProducts.length === 0 ||
    cartProducts.some(
      (product) =>
        !product.stock || (quantities[product.id] ?? 1) > 500
    );

  // Currency formatter
  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <>
      <Header isCart={true} />

      <div className="cart-container">
        <h2>Cart List</h2>
        {cartProducts.length === 0 && (
          <h3>Your cart is empty</h3>
        )}

        {cartProducts.map((product) => (
          <Cart
            key={product.id}
            cart_data={product}
            currency={currency}
            quantity={quantities[product.id] ?? 1}
            updateQuantity={updateQuantity}
          />
        ))}

        <div className="grand-total-container">
          <p className="total-product-price">
            <span>Total: </span>
            {currency.format(fullTotal)}
          </p>

          <p className="discount">
            <span>Discount (3%): </span>
            {currency.format(discount)}
          </p>

          <p className="grand-total-price">
            <span>Grand Total: </span>
            {currency.format(grandTotal)}
          </p>

          <button
            className="checkout-btn"
            disabled={isCheckoutDisabled}
          >
            Proceed to checkout
          </button>
        </div>
      </div>
    </>
  );
};

export default CartProducts;