import React from 'react'
import Header from './Header'

const Cart = () => {
  return (
    <div className="cart">
        <div className="product-details">
            <img src="https://images.openai.com/static-rsc-4/qU2XijERmRdIbnHOzco7H6e3ZMuJQzKW5zk2g9U7-vDQwFxP38Gcbb2eP_FBzLu0-cFCIXurq74YgNosiXQ0Ezu8rA-TXTVvSnN-4gVcAqdw0_whljYsW9I_ntOrlBVtinC-Wn3GkumDs_PRmx2svcJRMkFjB-yNa_IAFeoSOq54D957ir1m_ws7w8u2oMb9" />
            <div className="detail">
                <p className='product-name'>Apple MacBook Air</p>
                <p className='in-stock'>In Stock</p>
                <select className='product-count'>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                    <option value="10+">10+</option>
                </select>
            </div>
        </div>
        <div className="product-pricing">
            <p className='price'>$500</p>
            <p><span className='total-price-label'>Total: </span><br /><span className='total-price'>$500</span></p>
        </div>
    </div>
  )
}

export default Cart
