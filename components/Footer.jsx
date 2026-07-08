// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white py-8 mt-auto border-t border-slate-700">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-xl font-semibold mb-2 text-cyan-400">Магазин техніки «TechShop»</h3>
        <p className="text-slate-400 mb-4">вул. Степана Бандери, 12, Київ</p>
        <p className="text-slate-500 text-sm">
          © 2026 Віктор | 3 курс «Основи обробки та передачі інформації»
        </p>
      </div>
    </footer>
  );
}