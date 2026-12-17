import "./Cart.css";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import {CartList} from './CartList'
import {CartSummary} from './CartSummary'

export const CartView = ()=>{
    const { cart } = useCart();

    return (
    <section>
        <h1 className="cartView_title">Mis Compras</h1>
        {cart.length ?
            (<article className="cartContainer">
            <CartList  />
            <CartSummary />
            </article>
            ):(
            <article className="cartContainer">
            <p>Carrito vacio</p>
            <Link to={'/'}>Volver</Link>
            </article>)
        }
    </section>
    );
}