'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }) {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/product/${product.id}`);
  };

  return (
    <div className="product-card" onClick={handleClick}>
      <div className="img-container">
        <Image src={product.image} alt={product.title} width={120} height={120} style={{ objectFit: 'contain' }} />
      </div>
      <h3 className="product-title" title={product.title}>{product.title}</h3>
      <div className="card-footer">
        <span className="rating">★ {product.rating?.rate ?? '4.5'}</span>
        <span className="price">${product.price.toFixed(2)}</span>
      </div>
    </div>
  );
}