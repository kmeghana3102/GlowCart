import React from 'react';
import Header from './Header';
import Cart from './Cart';
import Products from "./Products";
import {CartContextProvider} from "./CartContext";
import { UserProgressContextProvider } from './UserProgressContext';
const Home = () => {
    return (
      <UserProgressContextProvider>
        <CartContextProvider>
          <Header />
          <Products />
          <Cart />
        </CartContextProvider>
        </UserProgressContextProvider>
      );
}

export default Home