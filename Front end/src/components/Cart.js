import React, { useContext } from 'react'
import Modal from './Modal';
import {NavLink} from 'react-router-dom';
import CartContext from './CartContext';
import '../styles/cart.css';
import UserProgressContext from './UserProgressContext';

const Cart = () => {
  const cartCtx=useContext(CartContext);
  const UserProgressCtx = useContext(UserProgressContext);

  const cartTotal = cartCtx.items.reduce(
    (totalPrice,item)=>totalPrice+item.quantity*item.price,0);

function handleCloseCart(){
    UserProgressCtx.hideCart();
}

  return (
   <Modal className='cart' open={UserProgressCtx.progress==='cart'} >
      <h2 style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>Your Cart</h2>
     <ul className='ul-cart'>
        {cartCtx.items.map((item)=>(
            <li key={item.id} className='li-cart'>
                {item.name}-{item.quantity}
            </li>
        ))}
     </ul>
     <p className='cart-total'>
          ${cartTotal}
     </p>
     <p className='modal-actions'>
        <button onClick={handleCloseCart}>Close</button>
        <NavLink to="/final">
          <button>Go to Checkout</button>
        </NavLink>
     </p>

   </Modal>
  )
}

export default Cart