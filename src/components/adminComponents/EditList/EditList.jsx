import { Button, Table } from "react-bootstrap"
import { ProductFormContainer } from "../ProductForm/ProductFormContainer"
import { PenSquare, Trash } from "pixelarticons/react"
import { ModalBox } from "../../ModalBox/ModalBox"

export const EditList = ({ products, actionError, editing, onEdit, onCancelEdit,onConfirmDelete,onDeleteClick,productToDelete,onCancelDelete,onSaved })=>{

    return(
                <section className="col-md-4 mx-auto">
            <h2>Lista de Productos</h2>

            {actionError && <p>{actionError}</p>}

            <Table striped bordered hover responsive  style={{tableLayout: 'fixed'}}>
                <colgroup>
                    <col style={{ width: '10%' }} />
                    <col style={{ width: '40%' }} />
                    <col style={{ width: '25%' }} />
                    <col style={{ width: '25%' }} />
                    </colgroup>
                <thead>
                    <tr>
                        <th> </th>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map((product)=>(
                        <tr key={product.id}>
                            <td><img src={product.image} alt={product.name} /></td>
                            <td>{product.name}</td>
                            <td>{product.cost}</td>
                            <td>
                                <Button variant="warning" onClick={()=>onEdit(product)}><PenSquare/></Button>
                                <Button variant="danger" onClick={()=>onDeleteClick(product)}><Trash/></Button> 
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
            {editing && (
                        <ModalBox
                        show={Boolean(editing)}
                        onHide={onCancelEdit}
                        title={`${editing.name}`}
                        
                        >
                            <ProductFormContainer
                                key={editing.id}
                                initialProduct={editing}
                                onSaved={onSaved}
                            />
                        </ModalBox>
                    )}
                    <ModalBox
                    title='Eliminar producto'
                    onHide={onCancelDelete}
                    show={Boolean(productToDelete)}
                    footer={<>
                        <Button variant="secondary" onClick={onCancelDelete}>Cancelar</Button>
                        <Button variant="danger" onClick={onConfirmDelete}>Eliminar</Button>
                    </>}
                    >
                    <p>¿Estás seguro de que deseas eliminar {productToDelete?.name}?</p>

                    </ModalBox>
        </section>
    )
}