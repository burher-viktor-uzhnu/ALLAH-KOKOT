// components/MenuFilter.jsx
'use client'
import { useState } from 'react'
import MenuCard from './MenuCard'

const techItems = [
  { id: 1, name: "iPhone 15 Pro", description: "Флагманський смартфон з титановим корпусом та потужною камерою.", price: 45000, emoji: "📱", category: "Смартфони", available: true },
  { id: 2, name: "MacBook Air M3", description: "Ультратонкий ноутбук для роботи та навчання з неймовірною автономністю.", price: 52000, emoji: "💻", category: "Ноутбуки", available: true },
  { id: 3, name: "AirPods Pro 2", description: "Навушники з активним шумозаглушенням та чистим просторовим звуком.", price: 11000, emoji: "🎧", category: "Аксесуари", available: true },
  { id: 4, name: "Samsung Galaxy S24", description: "Сучасний смартфон з підтримкою штучного інтелекту Galaxy AI.", price: 38000, emoji: "📲", category: "Смартфони", available: true },
  { id: 5, name: "Asus ROG Strix", description: "Потужний ігровий ноутбук із топовою відеокартою RTX.", price: 65000, emoji: "🎮", category: "Ноутбуки", available: false },
  { id: 6, name: "Apple Watch 9", description: "Розумний годинник з фітнес-трекером та вимірюванням кисню в крові.", price: 18000, emoji: "⌚", category: "Аксесуари", available: true },
  { id: 7, name: "PowerBank 20000mAh", description: "Швидка зарядка для кількох пристроїв одночасно у будь-яких умовах.", price: 1500, emoji: "🔋", category: "Аксесуари", available: true },
  { id: 8, name: "iPad Air", description: "Потужний планшет для малювання, ігор та перегляду контенту.", price: 28000, emoji: "📟", category: "Планшети", available: false },
]

const categories = ["Всі", ...new Set(techItems.map(item => item.category))]

export default function MenuFilter() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('Всі')
  const [showAvailableOnly, setShowAvailableOnly] = useState(false)

  const filteredItems = techItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'Всі' || item.category === activeCategory
    const matchesAvailability = !showAvailableOnly || item.available
    return matchesSearch && matchesCategory && matchesAvailability
  })

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Пошук гаджетів за назвою..."
        className="w-full px-4 py-3 border border-slate-200 rounded-xl mb-6 focus:outline-none focus:border-cyan-500 text-slate-900 shadow-sm transition"
      />

      <div className="flex flex-wrap gap-2 mb-5">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition cursor-pointer ${
              activeCategory === cat
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <label className="flex items-center gap-2 mb-6 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={showAvailableOnly}
          onChange={(e) => setShowAvailableOnly(e.target.checked)}
          className="w-4 h-4 text-cyan-600 border-slate-300 rounded focus:ring-cyan-500"
        />
        <span className="text-slate-700 text-sm font-medium">Тільки в наявності</span>
      </label>

      <p className="text-sm text-slate-500 mb-6">
        Знайдено моделей: <span className="font-bold text-slate-800">{filteredItems.length}</span> з {techItems.length}
      </p>

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <MenuCard key={item.id} {...item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-200">
          <p className="text-slate-400 text-lg font-medium">Такого гаджета у нас немає 😢</p>
        </div>
      )}
    </div>
  )
}