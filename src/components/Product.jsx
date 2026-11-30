import React, { useContext } from "react";
import Context from "./Context";

const Product = ({ product }) => {

  const { cart, setCart } = useContext(Context);

  const currency = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

  return (
    <div className="card">
      <div className="card-header">
        <img src={product.image} />
      </div>
      <div className="card-body">
        <h3>{product?.title}</h3>
        <p className="feature">{product.specification}</p>
        <div className="rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <i
              key={star}
              className={
                product.rating.rate >= star
                  ? "fa-solid fa-star"
                  : product.rating.rate >= star - 0.5
                    ? "fa-solid fa-star-half-stroke"
                    : "fa-regular fa-star"
              }
            ></i>
          ))}
          <span>{product.rating.rate.toFixed(1)}</span>
        </div>
        <p className="price">{currency.format(product.price)}</p>
        {!cart.includes(product.id) && (
          <button onClick={()=>(setCart([...cart, product.id]))}>
            <i class="fa-solid fa-cart-shopping"></i>
            Add to cart
          </button>
        )}

        {cart.includes(product.id) && (
          <button className="remove-cart" onClick={()=> (setCart(cart.filter((c)=> c!==product.id)))}>
            Remove from cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;
