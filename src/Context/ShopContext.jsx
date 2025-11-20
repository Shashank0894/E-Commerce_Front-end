import React, { createContext} from "react";
import all_product from '../Components/Assets/all_product'
export const ShopContext = createContext(null);

 const getDefaultCart = ()=>{
    let cart = {};
    for(let i=1;i<=all_product.length+1; i++){
        cart[i]=0;
    }
    return cart;
   }

const ShopContextProvider =(props)=>{
    const [cartItems,setCartItems]= React.useState(getDefaultCart());
    
   
    const addToCart = (itemId) => {
  const id = itemId.toString();
  setCartItems(prev => ({
    ...prev,
    [id]: (prev[id] || 0) + 1
  }));
};

   const removeFromCart = (itemId) => {
  const id = itemId.toString();
  setCartItems(prev => ({
    ...prev,
    [id]: (prev[id] || 0) - 1
  }));
};

const getTotalCartAmount = () => {
    let totalAmount = 0;
    for(const itemId in cartItems){
        const qty = cartItems[itemId];
        if(qty > 0){
            const itemInfo = all_product.find((product)=> product.id === parseInt(itemId));
            if(itemInfo){
               totalAmount += qty * itemInfo.new_price;
            }
        }
    }
    return totalAmount;
}

const getTotalCartItems = ()=>{
  let totalItems =0;
  for(const itemId in cartItems){
    const qty = cartItems[itemId];
    if(qty>0){
      totalItems += qty;
    }
  }
  return totalItems;
}
   
    const contextValue={all_product, cartItems, addToCart, removeFromCart, getTotalCartAmount, getTotalCartItems}
    return(
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;