// app/menu/page.js
import MenuFilter from "@/components/MenuFilter";

export default function MenuPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-gradient-to-r from-slate-900 to-slate-800 text-white py-16 shadow-inner">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold mb-3 tracking-tight">Каталог техніки</h1>
          <p className="text-lg text-slate-300 max-w-md mx-auto">Обирайте найкращі девайси з офіційною гарантією</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <MenuFilter />
        </div>
      </section>
    </div>
  );
}