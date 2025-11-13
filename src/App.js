import React from 'react';
import ProductName from './components/Name';
import ProductPrice from './components/Price';
import ProductDescription from './components/Description';
import ProductImage from './components/Images';
import product from './product';

const App = () => {
  const prenom = "Votre Prenom";

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Produit</h1>
      <div style={{ border: '1px solid #ccc', padding: '20px', display: 'inline-block' }}>
        <ProductName />
        <ProductPrice />
        <ProductDescription />
        <ProductImage />
      </div>
    </div>
  );
};

export default App;
