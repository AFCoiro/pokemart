import { useEffect, useState } from "react"
import { Loading } from "../../Loading/Loading"
import { getByCategory, deleteProduct } from "../../../services/productService"
import { useParams } from "react-router-dom"
import { EditList } from "../EditList/EditList";

export const EditListContainer = ({category: categoryProp})=>{
    
    const { category: categoryParam } = useParams()
    const category = categoryProp ?? categoryParam;

const [products, setProducts] = useState([]);
    const [errors, setErrors] = useState(null);
    const [loading, setLoading] = useState(true);
    const [actionError, setActionError] = useState(null);
    const [editing, setEditing] = useState(null);
    const [productToDelete, setProductToDelete] = useState(null);

    useEffect(()=>{
       getByCategory(category)
        .then(data=>setProducts(data))
        .catch((err)=>setErrors(err.message))
        .finally(()=> setLoading(false))
    },[category])

    if (loading) {return <Loading/>}
    if (errors) {return <p>{errors}</p>}
    
    const handleSaved = (updated) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? { ...p, ...updated } : p)))
    setEditing(null)
}

const handleConfirmDelete = async () => {
        if (!productToDelete) return;

        try {
            setActionError(null);
            await deleteProduct(productToDelete.id);
            setProducts((prod) => prod.filter((p) => p.id !== productToDelete.id));
            setProductToDelete(null);
        } catch {
            setActionError("Error al borrar producto");
        }
    };
    
    return(
        <EditList
products={products}
            actionError={actionError}
            editing={editing}
            onEdit={setEditing}
            onCancelEdit={() => setEditing(null)}
            productToDelete={productToDelete}
            onDeleteClick={setProductToDelete}
            onCancelDelete={() => setProductToDelete(null)}
            onConfirmDelete={handleConfirmDelete}
            onSaved={handleSaved}
         />
    )
}

