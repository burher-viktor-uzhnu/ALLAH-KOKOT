// components/MenuCard.jsx
export default function MenuCard({ name, description, price, emoji, category, available = true }) {
  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col justify-between ${!available ? 'opacity-55' : ''}`}>
      <div>
        <div className="h-40 bg-slate-50 flex items-center justify-center border-b border-slate-100">
          <span className="text-6xl transform hover:scale-110 transition duration-300">{emoji}</span>
        </div>
        <div className="p-5">
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="text-lg font-bold text-slate-800 leading-tight">{name}</h3>
            {available ? (
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                В наявності
              </span>
            ) : (
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200 shrink-0">
                Немає
              </span>
            )}
          </div>
          <p className="text-slate-600 text-sm mb-4 line-clamp-2">{description}</p>
        </div>
      </div>
      
      <div className="p-5 pt-0 border-t border-slate-50 flex justify-between items-center bg-slate-50/50">
        <span className="text-cyan-700 font-extrabold text-xl">{price.toLocaleString()} грн</span>
        <span className="text-xs text-slate-500 bg-slate-200/70 px-2 py-1 rounded-md font-medium">{category}</span>
      </div>
    </div>
  );
}