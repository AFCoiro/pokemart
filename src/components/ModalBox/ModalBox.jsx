import { ModalBody } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';

export const ModalBox =({show,onHide,size,children,title,footer})=>{
    return(
        <Modal
            show={show}
            onHide={onHide}
            size={size}
            centered
             >
           {title && ( <Modal.Header closeButton>
                <Modal.Title>{title}</Modal.Title>
            </Modal.Header>)}

            <ModalBody>
                {children}
            </ModalBody>

           {footer &&
                <Modal.Footer>  
                        {footer}
                </Modal.Footer>
            }
        </Modal>
    )
}