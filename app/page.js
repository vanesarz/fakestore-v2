'use client';
import { useEffect, useState } from 'react';
import ProductList from '@/components/ProductList';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        const processed = data
          .map(p => ({
            ...p,
            price: p.price * 0.2,
          }));

        setProducts(processed);
        setHydrated(true);
      })
      .catch(err => console.error('Failed to fetch products:', err));
  }, []);

  if (!hydrated) return null;

  return (
    <section className="app">
      <h1>CSR Products</h1>
      <ProductList products={products} />
    </section>
  );
}
