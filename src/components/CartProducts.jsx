import React from 'react'
import Header from './Header'
import Cart from './Cart'

const CartProducts = () => {
  return (
    <>
      <Header isCart={true}/>
      <div className="cart-container">
        <Cart />
        <Cart />
        <Cart />
        <Cart />
        <Cart />

        <div className="grand-total-container">
          <p className="total-product-price"><span>Total: </span>$50000</p>
          <p className="discount"><span>Descount: </span>3%</p>
          <p className="grand-total-price"><span>Grand Total: </span>47000</p>
        </div>
      </div>
    </>
  )
}

export default CartProducts
