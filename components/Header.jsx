// components/Header.jsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-slate-900 text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-cyan-400 hover:text-cyan-300 transition">
          💻 TechShop
        </Link>
        <nav>
          <ul className="flex gap-6">
            <li>
              <Link href="/" className="hover:text-cyan-400 transition">
                Головна
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-cyan-400 transition">
                Каталог
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-cyan-400 transition">
                Про нас
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}