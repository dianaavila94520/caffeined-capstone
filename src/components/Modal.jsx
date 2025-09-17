import ReactDom from 'react-dom';

function Modal(props) {
 const { children, handleClosemodal } = props;

 return ReactDom.createPortal(
  <div className="modal-container">
   <button onClick={handleClosemodal} className="modal-underlay" />
   <div className="modal-content">
    {children}
    <h2>tesff</h2>
   </div>
  </div>,
  document.querySelector('#portal')
 );
}

export default Modal;
