import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export default function CartProvider({children}){
    const [items, setItems] = useState([]);
    //Ajout de produit dans le panier
    const addItem = (product)=>{
        setItems((prevItems)=>{
            const existingItem = prevItems.find(item => item.id === product.id);
            if(existingItem){
                return prevItems.map(item => item.id === product.id ?
                    {...item,quantity: item.quantity + 1} : item
                )
            }
            return [...prevItems,{...product,quantity:1}]
        });
    }
    // Supprimer un produit du panier
    const removeItem = (productId) => {
        setItems((prevItems) => prevItems.filter(item => item.id !== productId));
    }
    //mettre a jour la qte dans le panier
    const updateQuantity = (productId, newQuantity) => {
        setItems((prevItems)=>{
            return prevItems.map(item => 
                item.id === productId
                ? {...item,quantity:Math.max(1,newQuantity)}
                : item
            )
        })
    }
    //somme a payer
    const getTotal = () =>{
        return items.reduce((total, item) => total + item.price * item.quantity,0).toFixed(2)
    }



    return (
        <CartContext.Provider value={{ items, setItems, addItem, removeItem, updateQuantity, getTotal }}>
            { children }
        </CartContext.Provider>
    )
}


export function useCart(){
    const context = useContext(CartContext);
    if(context === undefined){
        throw new Error("useCart must be used within a CartProvider Component")
    }
    return context;
}