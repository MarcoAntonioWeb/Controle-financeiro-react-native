import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [products, setProducts] = useState([
    { id: '1', name: 'Arroz 5kg', price: 25.50, stock: 10, category: 'Alimentos' },
    { id: '2', name: 'Feijão 1kg', price: 8.90, stock: 15, category: 'Alimentos' },
    { id: '3', name: 'Óleo de Soja', price: 6.50, stock: 2, category: 'Alimentos' },
    { id: '4', name: 'Leite Integral 1L', price: 5.20, stock: 24, category: 'Laticínios' },
    { id: '5', name: 'Café 500g', price: 14.50, stock: 8, category: 'Alimentos' },
    { id: '6', name: 'Açúcar 1kg', price: 4.50, stock: 12, category: 'Alimentos' },
  ]);

  const [sales, setSales] = useState([
    { id: '1', productId: '1', quantity: 1, total: 25.50, date: new Date(Date.now() - 86400000).toISOString() },
    { id: '2', productId: '2', quantity: 2, total: 17.80, date: new Date().toISOString() },
  ]);

  const [transactions, setTransactions] = useState([
    { id: '1', type: 'saida', description: 'Pagamento Luz', amount: 150.00, date: new Date(Date.now() - 172800000).toISOString() },
    { id: '2', type: 'entrada', description: 'Aporte Inicial', amount: 2000.00, date: new Date(Date.now() - 259200000).toISOString() },
    { id: '3', type: 'saida', description: 'Compra de Mercadoria', amount: 450.00, date: new Date(Date.now() - 86400000).toISOString() },
    { id: '4', type: 'entrada', description: 'Venda: Arroz 5kg', amount: 25.50, date: new Date(Date.now() - 86400000).toISOString() },
    { id: '5', type: 'entrada', description: 'Venda: Feijão 1kg', amount: 17.80, date: new Date().toISOString() },
  ]);

  const addSale = (sale) => {
    const newSale = { ...sale, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString() };
    setSales([...sales, newSale]);
    
    // Update stock
    setProducts(prevProducts => 
      prevProducts.map(p => 
        p.id === sale.productId ? { ...p, stock: p.stock - sale.quantity } : p
      )
    );

    // Add to transactions
    const product = products.find(p => p.id === sale.productId);
    addTransaction({
      type: 'entrada',
      description: `Venda: ${product ? product.name : 'Produto'}`,
      amount: sale.total,
    });
  };

  const addTransaction = (transaction) => {
    const newTransaction = { 
      ...transaction, 
      id: Math.random().toString(36).substr(2, 9), 
      date: new Date().toISOString() 
    };
    setTransactions([...transactions, newTransaction]);
  };

  const addProduct = (product) => {
    const newProduct = { ...product, id: Math.random().toString(36).substr(2, 9) };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  return (
    <AppContext.Provider value={{
      products,
      sales,
      transactions,
      addSale,
      addTransaction,
      addProduct,
      updateProduct,
    }}>
      {children}
    </AppContext.Provider>
  );
};
