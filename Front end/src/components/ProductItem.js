import classes from '../styles/ProductItem.module.css';
import { useContext } from 'react';
import CartContext from './CartContext';

const ProductItem = ({product}) => {
   const cartCtx = useContext(CartContext);
   function cartHandler(){
      cartCtx.addItem(product);
   }
  return (
   <li className={classes.product}>
    <article className={classes.article}>
        <img src={`http://localhost:8000/static/${product.image}`} alt={product.name} />
     <div>
        <h3>{product.name}</h3>
        <div className={classes.desc}>{product.description}</div>
        <div className={classes.price}>${product.price}</div>
     </div>
     <p className={classes.actions}>
        <button onClick={cartHandler}>Add to Cart</button>
     </p>
     </article>
   </li>
  )
}

export default ProductItem