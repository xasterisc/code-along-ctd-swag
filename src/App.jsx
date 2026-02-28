import { useEffect, useState } from 'react';
import './App.css';
import inventoryData from './assets/inventory.json';
import Header from './Header';
import Footer from './Footer';
import ProductList from './ProductList';

function App() {
  const [inventory, setInventory] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setInventory([...inventoryData.inventory]);
  }, []);

  function handleAddItemToCart(id) {
    const target = inventory.find((item) => item.id === id);
    if (!target) {
      console.error('cart error: item not found');
      return;
    }
    const cartItem = { ...target, cartItemId: Date.now() };
    console.log(cartItem);
    setCart([...cart, cartItem]);
  }

  return (
    <main>
      <Header cart={cart} />
      <ProductList
        inventory={inventory}
        handleAddItemToCart={handleAddItemToCart}
      />
      <Footer />
    </main>
  );
}

export default App;
