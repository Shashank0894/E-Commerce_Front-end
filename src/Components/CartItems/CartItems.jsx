import React from 'react'
import './CartItems.css'
import { ShopContext } from '../../Context/ShopContext';
import { useContext } from 'react'
import remove_icon from '../Assets/cart_cross_icon.png'

const CartItems = () => {
  const { all_product, cartItems, removeFromCart, getTotalCartAmount } = useContext(ShopContext);

  return (
    <div className='cartitems'>
      <div className="cartitems-format-main ">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr/>

      {all_product.map((e) => {
        const qty = cartItems[e.id.toString()] || 0;
        if (qty > 0) {
          return (
            <div key={e.id}>
              <div className="cartitems-format cartitems-format-main">
                <img src={e.image} alt="" className='carticon-product-icon' />
                <p>{e.name}</p>
                <p>${e.new_price}</p>
                <button className='cartitems-quantity'>{qty}</button>
                <p>${e.new_price * qty}</p>
                <img
                  src={remove_icon} className='cartitems-remove-icon'
                  onClick={() => removeFromCart(e.id.toString())}
                  alt="remove"
                />
              </div>
              <hr/>
            </div>
          );
        }
        return null;
      })}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Total</h1>
          <div>
            <div className="cartitems-total-item">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr/>
            <div className="cartitems-total-item">
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>
            <hr/>
            <div className="cartitems-total-item">
              <h3>Total</h3>
              <h3>${getTotalCartAmount()}</h3>
            </div>
          </div>
          <button>Proceed To Checkout </button>
        </div>
        <div className="cartitems-promocode">
          <p>Apply Promo Code Here</p>
          <div className="cartitems-promobox">
            <input type="text" placeholder='Enter Your Code' />
            <button>Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems
