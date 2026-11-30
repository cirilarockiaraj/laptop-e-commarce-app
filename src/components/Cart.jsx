import React, { useState } from "react";

const Cart = ({
    cart_data,
    currency,
    quantity,
    updateQuantity,
}) => {
    const [isCustom, setIsCustom] = useState(quantity > 10);
    const [customQuantity, setCustomQuantity] = useState(
        String(quantity)
    );

    const maxStock = 500;

    // Check stock availability
    const isAvailable = cart_data.stock && quantity <= maxStock;

    // Calculate product total
    const currentTotal = cart_data.price * quantity;

    // Handle dropdown quantity
    const handleQuantity = (e) => {
        const value = e.target.value;

        if (value === "10+") {
            setIsCustom(true);
            setCustomQuantity("11");
            updateQuantity(cart_data.id, 11);
        } else {
            updateQuantity(cart_data.id, Number(value));
        }
    };

    // Handle custom quantity
    const handleCustomQuantity = (e) => {
        const value = e.target.value;
        setCustomQuantity(value);

        const count = Number(value);

        if (Number.isSafeInteger(count) && count >= 1) {
            updateQuantity(cart_data.id, count);
        }
    };

    // Validate quantity when leaving the input
    const handleBlur = () => {
        setCustomQuantity(String(quantity));
    };

    // Close custom input and reset quantity
    const closeCustomQuantity = () => {
        setIsCustom(false);
        setCustomQuantity("1");
        updateQuantity(cart_data.id, 1);
    };

    return (
        <div className="cart">
            <div className="product-details">
                <img
                    src={cart_data.image}
                    alt={cart_data.title}
                />

                <div className="detail">
                    <p className="product-name">
                        {cart_data.title}
                    </p>

                    <p className={isAvailable ? "in-stock" : "out-stock"}>
                        {isAvailable ? "In Stock" : "Not available"}
                    </p>

                    {isCustom ? (
                        <div className="custom-quantity">
                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={customQuantity}
                                placeholder="Quantity"
                                aria-label="Product quantity"
                                onChange={handleCustomQuantity}
                                onBlur={handleBlur}
                            />

                            <button
                                onClick={closeCustomQuantity}
                                aria-label="Close custom quantity"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    ) : (
                        <select
                            className="product-count"
                            value={quantity}
                            onChange={handleQuantity}
                            aria-label="Product quantity"
                        >
                            {Array.from({ length: 10 }, (_, index) => (
                                <option
                                    key={index + 1}
                                    value={index + 1}
                                >
                                    {index + 1}
                                </option>
                            ))}

                            <option value="10+">10+</option>
                        </select>
                    )}

                    {quantity > maxStock && (
                        <p className="stock-warning">
                            Maximum available stock is {maxStock} units.
                        </p>
                    )}
                </div>
            </div>

            <div className="product-pricing">
                <p className="price">
                    {currency.format(cart_data.price)}
                </p>

                <p>
                    <span className="total-price-label">
                        Total:
                    </span>
                    <br />

                    <span className="total-price">
                        {isAvailable
                            ? currency.format(currentTotal)
                            : "Not available"}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Cart;