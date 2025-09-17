import Layout from './components/Layout.jsx';
import Hero from './components/Hero';
import CoffeeForm from './components/CoffeeForm';
import Stats from './components/stats.jsx';
import History from './components/History';
import Modal from './components/Modal.jsx';

function App() {
 const isAuthenticated = false;
 const AuthenticationContent = (
  <>
   <Stats />
   <History />
  </>
 );
 return (
  <Layout>
   <Hero />
   <CoffeeForm />

   {isAuthenticated && AuthenticationContent}
  </Layout>
 );
}

export default App;
