import { createContext, useState, useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";

export const ShoppingCartContext = createContext({
  items: [],
  addItemToCart: () => { },
  updateCartItemQuantity: () => { },
});

function shoppingCartReducer(state, action) {
  if (action.type === "ADD_ITEM") {
    const updatedItems = [...state.items];

    const existingCartItemIndex = updatedItems.findIndex(
      (item) => item.id === action.id
    );

    const existingCartItem = updatedItems[existingCartItemIndex];

    if (existingCartItem) {
      updatedItems[existingCartItemIndex] = {
        ...existingCartItem,
        quantity: existingCartItem.quantity + 1,
      };
    } else {
      const product = DUMMY_PRODUCTS.find(
        (product) => product.id === action.id
      );

      updatedItems.push({
        id: action.id,
        name: product.title,
        price: product.price,
        quantity: 1,
      });
    }

    return { items: updatedItems };
  }

  if (action.type === "UPDATE_ITEM") {
    const updatedItems = [...state.items];

    const updatedItemIndex = updatedItems.findIndex(
      (item) => item.id === action.productId
    );

    const updatedItem = {
      ...updatedItems[updatedItemIndex],
    };

    updatedItem.quantity += action.amount;

    if (updatedItem.quantity <= 0) {
      updatedItems.splice(updatedItemIndex, 1);
    } else {
      updatedItems[updatedItemIndex] = updatedItem;
    }

    return { items: updatedItems };
  }

  return state; // very important
}

export default function ShoppingCartContextProvider({ children }) {

  const [shoppingCartState, dispatch] = useReducer(shoppingCartReducer, {
    items: [],
  })

  function handleAddItemToCart(id) {
    dispatch({ type: "ADD_ITEM", id: id })

  }

  function handleUpdateCartItemQuantity(productId, amount) {
    dispatch({ type: "UPDATE_ITEM", productId: productId, amount: amount })

  }

  const ctxValue = {
    items: shoppingCartState.items,
    addItemToCart: handleAddItemToCart,
    updateCartItemQuantity: handleUpdateCartItemQuantity,
  };

  return (
    <ShoppingCartContext.Provider value={ctxValue}>
      {children}
    </ShoppingCartContext.Provider>
  );
}
