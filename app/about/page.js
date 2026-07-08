import MenuCard from "@/components/MenuCard";
const products = [
  {
    id: 1,
    name: "Класичний набір",
    description: "Популярний товар нашого магазину",
    price: 250,
    emoji: "📦",
    category: "Набори",
    available: true
  },

  {
    id: 2,
    name: "Преміум набір",
    description: "Покращена версія продукту",
    price: 500,
    emoji: "⭐",
    category: "Преміум",
    available: true
  },

  {
    id: 3,
    name: "Спеціальний товар",
    description: "Тимчасово відсутній",
    price: 300,
    emoji: "🔥",
    category: "Акції",
    available: false
  }
];
<div className="grid grid-cols-1 md:grid-cols-3 gap-8">

  {products.map(product => (
    <MenuCard
      key={product.id}
      {...product}
    />
  ))}

</div>
export default function AboutPage() {
  return (
    <main className="min-h-screen p-10">
      <h1 className="text-5xl font-bold mb-6">
        Про спортзал
      </h1>

      <p className="text-xl mb-4">
        SportFit Gym — сучасний спортивний зал із професійними тренерами та
        якісним обладнанням.
      </p>

      <p className="text-xl">
        Ми допомагаємо людям покращити фізичну форму, зміцнити здоров'я та
        досягти спортивних результатів.
      </p>
    </main>
  );
}