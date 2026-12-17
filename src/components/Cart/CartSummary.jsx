import "./Cart.css";
import { useCart } from "../../context/CartContext"

export const CartSummary = ()=>{
    const {totalCart,checkout} = useCart();
    const total = totalCart();
    
    return<div className="cartSummary">
        <h3>Resumen de compra</h3>

        <p>Total a pagar: {total} Tokens</p>

        <button onClick={()=>checkout()}>Finalizar compra</button>
    </div>
}