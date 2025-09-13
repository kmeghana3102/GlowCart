import classes from '../styles/Header.module.css';
import { useContext } from 'react';
import CartContext from './CartContext';
import UserProgressContext from './UserProgressContext';
import {Link } from 'react-router-dom';

export default function Header(){
  const cartCtx = useContext(CartContext);
  const UserProgressCtx = useContext(UserProgressContext);
  const count = cartCtx.items.reduce((totalNumberOfItems,item)=>{
    return totalNumberOfItems+item.quantity;
  },0);
  
  function handleShowCart(){
    UserProgressCtx.showCart();
  }
    return (
        <header className={classes.main}>
        <div className={classes.title}>
          <h1 className="h1-style">
          <Link to="/">GlowKart</Link>
          </h1>
        </div>
        <nav>
          <button onClick={handleShowCart}>
            Cart ({count})
           </button>
        </nav>
        </header>
        
    );
}