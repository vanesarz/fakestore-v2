import Image from 'next/image';

export default async function ProductDetail({ params }) {
  const res = await fetch(`https://fakestoreapi.com/products/${params.id}`);
  const product = await res.json();

  return (
    <section className="app">
      <h1>{product.title}</h1>
      <div className="flex flex-col md:flex-row gap-8 items-center">
        <div className="bg-white p-4 rounded-xl">
          <Image src={product.image} alt={product.title} width={200} height={200} />
        </div>
        <div>
          <p className="text-xl font-bold text-navy mb-4">${product.price}</p>
          <p className="text-darktext leading-relaxed max-w-lg">{product.description}</p>
          <p className="text-sm text-navy mt-2">★ {product.rating?.rate}</p>
        </div>
      </div>
    </section>
  );
}