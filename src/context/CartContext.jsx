import { useContext,createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ModalBox } from "../components/ModalBox/ModalBox";
import { Button } from "react-bootstrap";

const CartContext = createContext();

/* -------------------------------------------------------------------------- */
/*                                    HOOK                                    */
/* -------------------------------------------------------------------------- */
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = ()=>{
    const context = useContext(CartContext); 
    
    if(!context){
        throw new Error('useCart debe usarse dentro de un CartProvider')
    }
    return context;
}
/* -------------------------------------------------------------------------- */
/*                                  PROVIDER                                  */
/* -------------------------------------------------------------------------- */
export const CartProvider = ({children})=>{
    const navigate = useNavigate();
    const [cart,setCart] = useState([]);
    const [showModal, setShowModal] = useState(false);

    const isInCart=(item)=>{
        const inCart = cart.some((el)=>el.id === item.id)
        return inCart
    }
    const addItem = (item)=>{
        if(isInCart(item)){
            setShowModal({
                title:'Producto existente',
                message:'ya existe ese producto en el carrito'
            })
            return;
        }
        setCart([...cart,item]);
        setShowModal({
            title:'Producto agregado',
            message:'Producto agregado al carrito'
        })
    }

    const removeItem = (id) =>{
        const updateCart = cart.filter((el)=> el.id != id);
        setCart(updateCart);
        setShowModal({
            title:'Producto eliminado',
            message:"Eliminaste el producto correctamente"
        })
    }

    const clearCart= ()=>{
        setCart([])
    }

    const numOfItems = ()=>{
        return cart.length
    }

    /* -------------------------------------------------------------------------- */
    /*                                SUMA DE PAGO                                */
    /* -------------------------------------------------------------------------- */
    const totalCart = ()=>{
        return cart.reduce((ac,el)=> ac+el.cost,0)
    }
    /* -------------------------------------------------------------------------- */
    /*                                   COMPRA                                   */
    /* -------------------------------------------------------------------------- */
    const checkout = ()=>{
        setShowModal({
            title:'Compra Realizada',
            message:'Tu compra se realizó exitosamente'
        });
        clearCart();
        navigate('/');
    }

    const values = {
        cart,
        addItem,
        removeItem,
        clearCart,
        numOfItems,
        totalCart,
        checkout
    }

/* -------------------------------------------------------------------------- */
/*                                HANDLE MODAL                                */
/* -------------------------------------------------------------------------- */

const handleCloseModal = ()=>{
    const targetRoute = showModal?.redirectTo;
    setShowModal(null);
    if(targetRoute){
        navigate(targetRoute);
    }   
}

    return<>
            <CartContext.Provider value= {values} >
                        {children}
            </CartContext.Provider>
           
           <ModalBox
            show={Boolean(showModal)}
            onHide={handleCloseModal}
            title={showModal?.title}
            size="sm"
            footer={
                <Button variant="primary" onClick={handleCloseModal}>
                    Aceptar
                </Button>
            }
        >
            <p>{showModal?.message}</p>
        </ModalBox>
    </> 

}