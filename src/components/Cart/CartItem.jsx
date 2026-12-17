import "./Cart.css";
import { useCart } from "../../context/CartContext"


export const CartItem = ({name,id,category,image,cost})=>{
    
    const {removeItem} = useCart();

    return  <article  className="itemCart">
                <div className="itemCart-img">
                    <img src={image} alt={name} />
                </div>
                <header className="itemCart-header">

                    <div className="itemCart-copy">
                        <h2 className="itemCart-copy_name">{name}</h2>
                        <span className="itemCart-copy_category">Categoria: {category}</span>
                    </div>
                </header>

                <footer className="itemCart-footer">
                    <span className="itemCart-price">{cost} Tokens</span>
                    <button onClick={()=>removeItem(id)} >Eliminar</button>
                </footer>
            </article> 
}



