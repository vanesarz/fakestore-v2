import ProductList from '@/components/ProductList';

export const dynamic = 'force-static';

async function getProducts() {
  const res = await fetch('https://fakestoreapi.com/products');
  return res.json();
}

export default async function SSGPage() {
  const products = await getProducts();
  const processedProducts = products
    .map(product => ({
      ...product,
      price: product.price * 0.2,
    }));

  return (
    <section className="app">
      <h1>SSG Products</h1>
      <ProductList products={processedProducts} />
    </section>
  );
}