import { useState } from 'react';
import Product from './components/Product.jsx';
import Header from './components/Header.jsx';
import Shop from './components/Shop.jsx';
import { DUMMY_PRODUCTS } from './dummy-products.js';
import ShoppingCartContextProvider from './store/shopping-cart-context.jsx';

function App() {

  return (
    <>
    <ShoppingCartContextProvider>
      <Header
      />
      <Shop >
        <ul id="products">
          {DUMMY_PRODUCTS.map((product) => (
            <li key={product.id}>
              <Product {...product} />
            </li>
          ))}
        </ul>
      </Shop>
      </ShoppingCartContextProvider>
    </>
  );
}

export default App;
