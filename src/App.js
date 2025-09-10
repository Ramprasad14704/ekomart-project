import React from 'react';
import './App.css';
import Home from './Pages/Home/Home';
import './Home.css';
import Checkout from './Pages/Checkout/Checkout';
import Contact from './Pages/Contact/Contact';
import Product from './Pages/Product/Product';
import { BrowserRouter as Router,Routes, Route } from 'react-router-dom';



function App() {
  return (
    <div className="App">
     <Router>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<Product />} />
        </Routes>
      </div>
     </Router>
    </div>
  );
}

export default App;
