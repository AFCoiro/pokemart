import { Link } from 'react-router-dom';
import './ProductSuccess.css'
import { ModalBox } from '../ModalBox/ModalBox';

export const ProductSuccess = ({product, onClose})=>{
    if(!product) return null;

    return(
    <ModalBox 
        show={true} 
        onHide={onClose} 
        size="md"
        title="Carga de producto exitosa"
        footer={<>
        <button type="button" onClick={onClose}>Seguir Agregando</button>
        <button type="button" onClick={onClose}><Link to="/admin">Volver al panel</Link></button>
        </>}
        >
        <h2>{product.name} se cargó correctamente con el id:{product.id}.</h2>

        
    </ModalBox>
    )
}