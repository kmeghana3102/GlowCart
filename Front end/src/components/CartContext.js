import React from 'react';

import  { useReducer }  from  'react';

const CartContext = React.createContext({
  items: [],
  totalAmount: 0,
  addItem: (item) => {},
});

const cartReducer = (state, action) => {
  if (action.type === 'ADD_ITEM') {
    const existingCartItemIndex = state.items.findIndex(
      (item) => item.id === action.item.id
    );
    const updatedItems=[...state.items];

    if (existingCartItemIndex>-1) {
      const existingItem=state.items[existingCartItemIndex];
      const updatedItem = {
        ...existingItem,
        quantity:existingItem.quantity+1
      };
      updatedItems[existingCartItemIndex] = updatedItem;
    } else {
      updatedItems.push({...action.item,quantity:1});
    }

    return {
      ...state,
      items: updatedItems,
    };
  }
 

  return state;
};

export function CartContextProvider({children}){
  const [cart, dispatchCartAction]=useReducer(cartReducer,{items:[]});
  
  const addItem = (item) => {
    dispatchCartAction({ type: 'ADD_ITEM', item});
  };
  const cartContext={
    items:cart.items,
    addItem,
  }
  return <CartContext.Provider value={cartContext}>{children}</CartContext.Provider>
}

export default CartContext;