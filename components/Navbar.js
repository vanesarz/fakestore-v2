'use client';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const router = useRouter();

  const handleClick = () => {
    router.push('/');
  };

  return (
    <nav className="bg-navy p-4 text-white shadow-md sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex justify-center items-center">
        <h1 onClick={handleClick}>FakeStore Products</h1>
      </div>
    </nav>
  );
}