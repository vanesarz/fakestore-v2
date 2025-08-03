import ProductList from '@/components/ProductList';

async function getProducts() {
  const res = await fetch('https://fakestoreapi.com/products', { cache: 'no-store' });
  return res.json();
}

export default async function SSRPage() {
  const products = await getProducts();
  const processedProducts = products
    .map(product => ({
      ...product,
      price: product.price * 0.2,
    }));

  return (
    <section className="app">
      <h1>SSR Products</h1>
      <ProductList products={processedProducts} />
    </section>
  );
}