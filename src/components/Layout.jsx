import { useState } from 'react';
import Authentication from '../components/Authentication';

import Modal from '../components/Modal';

function Layout(props) {
 const { children } = props;
 const [showModal, setShowModal] = useState(false);

 const header = (
  <header>
   <div>
    <h1 className="text-gradient">CAFFEINED</h1>
    <p>For Coffee Inssociates</p>
   </div>
   <button onClick={() => setShowModal(true)}>
    <p>Sign Up !</p>
    <i className="fa-solid fa-mug-hot"></i>
   </button>
  </header>
 );

 const footer = (
  <footer>
   <p>
    <span className="text-gradient">Caffeind</span> was made by{' '}
    <a href="http://" target="_blank" rel="noopener noreferrer">
     Caffend Link
    </a>{' '}
    .Find my project in{' '}
    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
     Github
    </a>
   </p>
  </footer>
 );

 function handleClosemodal() {
  setShowModal(false);
 }

 return (
  <>
   {showModal && (
    <Modal handleClosemodal={handleClosemodal}>
     <Authentication />
    </Modal>
   )}
   {header}
   <main>{children}</main>
   {footer}
  </>
 );
}

export default Layout;
