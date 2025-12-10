import React, { createContext, useEffect, useState } from "react";


// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

export default function CartProvider({ children }) {

//favorites
const [favorites, setFavorites] = useState(() => {
    const savedFav = localStorage.getItem("favoritesItems");
    return savedFav ? JSON.parse(savedFav) : [];
  });
  
  const addToFavorites = (item) =>{
    setFavorites((prev) => {
        if(prev.some((i) => i.id === item.id)) return prev;
        return [...prev, item]
    })

  }

  useEffect(() => {
    localStorage.setItem("favoritesItems", JSON.stringify(favorites))
  }, [favorites])
  
  const removeFromFavorites = (id) =>{
    setFavorites((prev) => prev.filter((i) =>i.id !== id ))
  }









//cart

  const [cartItems, setCartItem] = useState(() => {
    const savedCart = localStorage.getItem("cartItems");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  //increaseQuantity

  const increaseQuantity = (id) => {
    setCartItem((privItems) =>
      privItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  //decreasQuantity

  const decreasQuantity = (id) => {
    setCartItem((privItems) =>
      privItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  //remiveFromCart

  const remiveFromCart = (id) => {
    setCartItem((privItems) => privItems.filter((item) => item.id !== id));
  };

  const addToCart = (item) => {
    setCartItem((prevItems) => [...prevItems, { ...item, quantity: 1 }]);
  };

  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreasQuantity,
        remiveFromCart,
        addToFavorites,
        removeFromFavorites,
        favorites 
        
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
