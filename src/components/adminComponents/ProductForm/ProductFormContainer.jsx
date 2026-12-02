import { useState } from "react"
import { ProductFormUI } from "./ProductFormUI"
import {validateProduct} from '../../../utils/validateProduct'
import { uploadImg } from '../../../services/uploadImg'
import { createProduct, editProduct } from '../../../services/productService'
import './ProductFormContainer.css'
import { ProductSuccess } from "../ProductSuccess"

const EMPTY_PRODUCT = {
    name:'',
    category:'',
    cost:'',
    effect:''
}

export const ProductFormContainer = ({initialProduct:initialProd, onSaved})=>{
    const [createdProduct, setCreatedProduct] = useState(null)
    const [loading,setLoading] = useState(false)
    const [errors,setErrors] = useState({})
    const [img, setImg] = useState(null)
    const [product,setProduct] = useState(initialProd ?? EMPTY_PRODUCT)


const handleChange = (e)=>{
    const {name,value} = e.target;
    setProduct({...product,[name]:value})
}

const handleFileChange = (e)=>{
    const image = e.target.files[0] || null;
    setImg(image);
}

const handlesubmit = async (e)=>{
    e.preventDefault()
    
    setErrors({})
    setLoading(true)

    const newErrors = validateProduct({...product,img})
    if(initialProd?.image && !img) delete newErrors.img; 
    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors)
        setLoading(false);
        return;     
    }
    try {
        const imgUrl = img ? await uploadImg(img) : product.image
        const campos = { ...product }
        const data = { ...campos, cost: Number(campos.cost), image: imgUrl }

        if (initialProd) {
            const updated = await editProduct(initialProd.id, data)
            onSaved(updated)
        } else {
            const newProduct = await createProduct(data)
            setProduct(EMPTY_PRODUCT)
            setImg(null)
            setCreatedProduct(newProduct)
        }

    } catch (error) {
        setErrors({general: error.message});

    }finally{
        setLoading(false);
    }
}

return(
    <>
        <ProductFormUI
            product={product}
            errors={errors}
            loading={loading}
            onChange={handleChange}
            onFileChange={handleFileChange}
            onSubmit={handlesubmit}
            title={initialProd ? 'Editar Producto' : 'Crear Producto'}
        />

        <ProductSuccess 
            product={createdProduct} 
            onClose={()=>setCreatedProduct(null)}
        />
    </>
)
}