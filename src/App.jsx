import AppRouter from './router/AppRouter.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import CartDrawer from './components/CartDrawer/CartDrawer.jsx';
import { useState } from 'react';


function App() {

  const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <>
      <Navbar
        onCartClick={() => setIsCartOpen(true)}
      />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      <AppRouter />
    </>
  )
}

export default App;