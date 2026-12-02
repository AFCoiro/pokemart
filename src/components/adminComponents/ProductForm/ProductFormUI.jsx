import { Link } from "react-router-dom";
import { CATEGORIES } from "../../../data/categories"  ;

export const ProductFormUI = ({
    title,
    product,
    errors,
    loading,
    onChange,
    onFileChange,
    onSubmit
    })=>{


    return <section>

        <form className="product-form" onSubmit={onSubmit}>
            <h2>{title}</h2>
            <div>
                <label htmlFor="name">Nombre:</label>
                <input 
                 id="name"
                 type="text"
                 name="name"
                 value={product.name}
                 onChange={onChange}
                 placeholder="Nombre de producto"
                 />
                 {errors.name && <p className="errorText">{errors.name}</p>}
            </div>

            <div>
                <label htmlFor="category" >Categoria:</label>
                <select
                 id="category"
                 name="category"
                 value={product.category} 
                 onChange={onChange}
                 >
                    <option value="">Seleccione una categoría</option>
                    {Object.entries(CATEGORIES).map(([key, value]) => (
                        <option key={key} value={key}>
                            {value}
                        </option>
                    ))}
                 </select>
                 {errors.category && <p className="errorText">{errors.category}</p>}
            </div>

            <div>
                <label htmlFor="cost">Precio:</label>
                <input 
                 id="cost"
                 type="number"
                 name="cost"
                 min="0"
                 value={product.cost}
                 onChange={onChange}
                 placeholder="Precio del producto"

                 />
                 {errors.cost && <p className="errorText">{errors.cost}</p>}
            </div>

            <div>
                <label htmlFor="effect">Efecto/descripción:</label>
                <textarea 
                 id="effect"
                 name="effect"
                 value={product.effect}
                 onChange={onChange}
                 placeholder="Efecto/descripción del producto"
                 />
                 {errors.effect && <p className="errorText">{errors.effect}</p>}
            </div>
            <div>
                <label htmlFor="img">
                    {product.image ? 'Cambiar imagen (opcional):' : 'Imagen:'}
                </label>
                <input
                    id="img"
                    type="file"
                    name="img"
                    accept="image/*"
                    onChange={onFileChange}
                />
                {product.image && (
                    <img src={product.image} alt="Imagen actual" className="admin-sprite" />
                )}
                {errors.img && <p className="errorText">{errors.img}</p>}
            </div>

            <button type="submit" disabled={loading}>
                {loading? 'Guardando...' : 'Guardar'}
            </button>

        {errors.general && <p className="errorText">{errors.general}</p>}

        </form>
        <Link to="/admin">Volver al panel de Administrador</Link>
    </section>
}